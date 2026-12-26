import { contactLimits, type ContactField } from "@/data/contact";
import { prisma } from "@/lib/prisma";

const HOUR = 60 * 60 * 1000;
/** Per visitor: plenty for a person, and stops one from using up OVERALL. */
const PER_VISITOR = 10;
/** Backstop against a flood from many addresses. */
const OVERALL = 300;

/** Recent sends by IP address. In memory only, so addresses are never stored. */
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const since = Date.now() - HOUR;
  if (recent.size > 5000) {
    for (const [key, times] of recent) {
      if (times[times.length - 1] < since) recent.delete(key);
    }
  }
  const times = (recent.get(ip) ?? []).filter((t) => t >= since);
  if (times.length >= PER_VISITOR) return true;
  recent.set(ip, [...times, Date.now()]);
  return false;
}

const reply = (status: number, error?: string) =>
  Response.json(error ? { error } : { ok: true }, { status });

/** Saves a message from the contact form, to be read at /techzadmin/messages. */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 20_000) return reply(413, "too long");
    const json: unknown = JSON.parse(text);
    if (!json || typeof json !== "object") return reply(400, "invalid");
    body = json as Record<string, unknown>;
  } catch {
    return reply(400, "invalid");
  }

  // A field people can't see. Only a script fills it in.
  if (body.leaveEmpty) return reply(400, "invalid");

  const data = {} as Record<ContactField, string>;
  for (const key of Object.keys(contactLimits) as ContactField[]) {
    const value = body[key] ?? "";
    if (typeof value !== "string") return reply(400, "invalid");
    // Postgres can't store NUL characters.
    data[key] = value.replaceAll("\0", "").trim();
    if (data[key].length > contactLimits[key]) return reply(400, "too long");
  }
  data.email = data.email.toLowerCase();
  if (!data.name || !/^[^\s@,;<>"]+@[^\s@,;<>"]+$/.test(data.email)) {
    return reply(400, "invalid");
  }

  // Vercel sets x-real-ip itself, so a visitor can't fake it.
  if (tooMany(req.headers.get("x-real-ip") ?? "unknown")) {
    return reply(429, "too many");
  }

  try {
    const lastHour = await prisma.message.count({
      where: { createdAt: { gte: new Date(Date.now() - HOUR) } },
    });
    if (lastHour >= OVERALL) return reply(429, "too many");
    await prisma.message.create({ data });
  } catch (err) {
    console.error("[contact] Message not saved:", err);
    return reply(503, "not saved");
  }
  return reply(201);
}
