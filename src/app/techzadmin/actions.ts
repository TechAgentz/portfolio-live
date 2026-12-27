"use server";

import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";
import { Prisma, type User } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { MIN_PASSWORD } from "@/lib/password";
import { currentAdmin } from "@/lib/session";
import { site } from "@/data/site";
import { sectionLabels, shownSections } from "@/data/sections";
import type { SaveResult } from "./_components/AdminForm";

/** A problem the person can fix, shown to them as it is. */
class FormError extends Error {}

// ------------------------------------------------------------------
// Guard — every mutation requires an authenticated admin session.
// ------------------------------------------------------------------
async function requireAdmin() {
  const user = await currentAdmin();
  if (!user)
    throw new FormError(
      "You've been signed out, so nothing was saved. Sign in again in a new tab, then come back here and press Save.",
    );
  return user;
}

/**
 * Checks the sign-in, runs a save, and returns where to go next. Failures come
 * back as a plain message, so the form keeps what was typed.
 */
async function saving(run: (user: User) => Promise<string>): Promise<SaveResult> {
  try {
    return { to: await run(await requireAdmin()) };
  } catch (err) {
    if (err instanceof FormError) return { error: err.message };
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2002")
        return { error: "That web address is already used. Choose another one." };
      if (err.code === "P2025")
        return {
          error: "This item no longer exists. It may have been deleted in another tab.",
        };
    }
    console.error("[admin] Save failed:", err);
    return { error: "Couldn't save. Nothing was changed. Please try again in a minute." };
  }
}

function revalidateAll(listPath: string) {
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/blog", "layout");
  revalidatePath("/sitemap.xml");
  revalidatePath(listPath);
}

// ------------------------------------------------------------------
// FormData parsing helpers
// ------------------------------------------------------------------
const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
/** Sort order: a whole number the database can hold. */
const num = (fd: FormData, k: string) => {
  const n = Math.round(Number(fd.get(k)));
  return Number.isFinite(n) ? Math.max(-1e6, Math.min(1e6, n)) : 0;
};
const bool = (fd: FormData, k: string) => fd.get(k) === "on" || fd.get(k) === "true";
const csv = (s: string) =>
  s.split(",").map((t) => t.trim()).filter(Boolean);
const lines = (s: string) =>
  s.split("\n").map((l) => l.trim()).filter(Boolean);
const nullable = (s: string) => (s === "" ? null : s);

/** A field that can't be left empty. */
function need(fd: FormData, k: string, label: string) {
  const v = str(fd, k);
  if (!v) throw new FormError(`${label} is empty. Please fill it in.`);
  return v;
}

/** A link to another site. "linkedin.com/x" becomes "https://linkedin.com/x". */
function link(fd: FormData, k: string, label: string) {
  const v = str(fd, k);
  if (!v) return "";
  try {
    const u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(v) ? v : `https://${v}`);
    if (/^https?:$/.test(u.protocol) && u.hostname.includes(".")) return u.href;
  } catch {}
  throw new FormError(
    `${label} isn't a full link. Copy it from your browser's address bar.`,
  );
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f'\u2019]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** An unused slug made from the title, e.g. "ai-agents" then "ai-agents-2". */
function freeSlug(title: string, fallback: string, rows: { slug: string }[]) {
  const base = slugify(title) || fallback;
  const taken = new Set(rows.map((r) => r.slug));
  let slug = base;
  for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
  return slug;
}

const slugOnly = { select: { slug: true } } as const;

// ============================ MEMBERS ============================
export async function saveMember(fd: FormData) {
  return saving(async () => {
    const id = str(fd, "id");
    const data = {
      name: need(fd, "name", "Name"),
      role: need(fd, "role", "Role"),
      bio: need(fd, "bio", "Bio"),
      photo: need(fd, "photo", "Photo"),
      skills: csv(str(fd, "skills")),
      linkedin: nullable(link(fd, "linkedin", "LinkedIn")),
      github: nullable(link(fd, "github", "GitHub")),
      twitter: nullable(link(fd, "twitter", "X (Twitter)")),
      order: num(fd, "order"),
    };
    if (id) await prisma.member.update({ where: { id }, data });
    else await prisma.member.create({ data });
    revalidateAll("/techzadmin/team");
    return "/techzadmin/team?flash=saved";
  });
}

export async function deleteMember(fd: FormData) {
  await requireAdmin();
  await prisma.member.deleteMany({ where: { id: str(fd, "id") } });
  revalidateAll("/techzadmin/team");
}

// ============================ PROJECTS ============================
export async function saveProject(fd: FormData) {
  return saving(async () => {
    const id = str(fd, "id");
    const results = lines(str(fd, "results")).map((l) => {
      const [value, ...label] = l.split("|").map((x) => x.trim());
      return { value, label: label.join(" ") };
    });
    let gallery: string[] = [];
    try {
      const parsed = JSON.parse(str(fd, "gallery") || "[]");
      if (Array.isArray(parsed)) gallery = parsed.filter((x) => typeof x === "string");
    } catch {}
    const data = {
      title: need(fd, "title", "Title"),
      category: need(fd, "category", "Category"),
      year: need(fd, "year", "Year"),
      summary: need(fd, "summary", "Summary"),
      cover: need(fd, "cover", "Cover image"),
      gallery,
      demoVideo: str(fd, "demoVideo"),
      tags: csv(str(fd, "tags")),
      client: str(fd, "client"),
      challenge: str(fd, "challenge"),
      solution: str(fd, "solution"),
      results,
      order: num(fd, "order"),
    };
    // The slug is only an internal id, set once: services point at it.
    if (id) await prisma.project.update({ where: { id }, data });
    else {
      const slug = freeSlug(
        data.title,
        "project",
        await prisma.project.findMany(slugOnly),
      );
      await prisma.project.create({ data: { ...data, slug } });
    }
    revalidateAll("/techzadmin/projects");
    return "/techzadmin/projects?flash=saved";
  });
}

export async function deleteProject(fd: FormData) {
  await requireAdmin();
  await prisma.project.deleteMany({ where: { id: str(fd, "id") } });
  revalidateAll("/techzadmin/projects");
}

// ============================ SERVICES ============================
export async function saveService(fd: FormData) {
  return saving(async () => {
    const id = str(fd, "id");
    const data = {
      title: need(fd, "title", "Title"),
      summary: need(fd, "summary", "Description"),
      cover: str(fd, "cover"),
      includes: lines(str(fd, "includes")),
      projects: fd.getAll("projects").map(String),
      order: num(fd, "order"),
    };
    // The slug stays put when a service is renamed, so shared links keep working.
    if (id) await prisma.service.update({ where: { id }, data });
    else {
      const slug = freeSlug(
        data.title,
        "service",
        await prisma.service.findMany(slugOnly),
      );
      await prisma.service.create({ data: { ...data, slug } });
    }
    revalidatePath("/", "layout"); // the footer on every page lists the services
    return "/techzadmin/services?flash=saved";
  });
}

export async function deleteService(fd: FormData) {
  await requireAdmin();
  await prisma.service.deleteMany({ where: { id: str(fd, "id") } });
  revalidatePath("/", "layout");
}

// ============================ POSTS ============================
export async function savePost(fd: FormData) {
  return saving(async () => {
    const id = str(fd, "id");
    const date = str(fd, "date") ? new Date(str(fd, "date")) : new Date();
    if (Number.isNaN(date.getTime()))
      throw new FormError("The date isn't right. Please pick it again.");
    const content = lines(need(fd, "content", "Content"));
    const words = content.join(" ").split(/\s+/).length;
    const data = {
      title: need(fd, "title", "Title"),
      excerpt: need(fd, "excerpt", "Short description"),
      date,
      readingTime:
        str(fd, "readingTime") || `${Math.max(1, Math.round(words / 200))} min read`,
      category: str(fd, "category"),
      cover: need(fd, "cover", "Cover image"),
      author: need(fd, "author", "Author"),
      content,
      published: bool(fd, "published"),
      order: num(fd, "order"),
    };
    const typed = slugify(str(fd, "slug"));
    // An empty web address keeps the one the post already has.
    if (id)
      await prisma.post.update({
        where: { id },
        data: typed ? { ...data, slug: typed } : data,
      });
    else {
      const slug =
        typed || freeSlug(data.title, "post", await prisma.post.findMany(slugOnly));
      await prisma.post.create({ data: { ...data, slug } });
    }
    revalidateAll("/techzadmin/blog");
    return "/techzadmin/blog?flash=saved";
  });
}

export async function deletePost(fd: FormData) {
  await requireAdmin();
  await prisma.post.deleteMany({ where: { id: str(fd, "id") } });
  revalidateAll("/techzadmin/blog");
}

// ============================ TESTIMONIALS ============================
export async function saveTestimonial(fd: FormData) {
  return saving(async () => {
    const id = str(fd, "id");
    const data = {
      quote: need(fd, "quote", "Quote"),
      name: need(fd, "name", "Name"),
      role: str(fd, "role"),
      company: str(fd, "company"),
      avatar: str(fd, "avatar"),
      order: num(fd, "order"),
    };
    if (id) await prisma.testimonial.update({ where: { id }, data });
    else await prisma.testimonial.create({ data });
    revalidateAll("/techzadmin/testimonials");
    return "/techzadmin/testimonials?flash=saved";
  });
}

export async function deleteTestimonial(fd: FormData) {
  await requireAdmin();
  await prisma.testimonial.deleteMany({ where: { id: str(fd, "id") } });
  revalidateAll("/techzadmin/testimonials");
}

// ============================ EXPERTISE ============================
export async function saveExpertise(fd: FormData) {
  return saving(async () => {
    const id = str(fd, "id");
    // The site doesn't show levels, so skills already saved keep theirs.
    const old = id ? await prisma.expertiseGroup.findUnique({ where: { id } }) : null;
    const levels = new Map(
      ((old?.skills ?? []) as { name: string; level: number }[]).map((x) => [x.name, x.level]),
    );
    const data = {
      title: need(fd, "title", "Title"),
      skills: lines(str(fd, "skills")).map((name) => ({
        name,
        level: levels.get(name) ?? 0,
      })),
      order: num(fd, "order"),
    };
    if (id) await prisma.expertiseGroup.update({ where: { id }, data });
    else await prisma.expertiseGroup.create({ data: { ...data, icon: "" } });
    revalidateAll("/techzadmin/expertise");
    return "/techzadmin/expertise?flash=saved";
  });
}

export async function deleteExpertise(fd: FormData) {
  await requireAdmin();
  await prisma.expertiseGroup.deleteMany({ where: { id: str(fd, "id") } });
  revalidateAll("/techzadmin/expertise");
}

// ============================ PROCESS ============================
export async function saveProcess(fd: FormData) {
  return saving(async () => {
    const id = str(fd, "id");
    const data = {
      step: str(fd, "step"),
      title: need(fd, "title", "Title"),
      body: need(fd, "body", "Body"),
      icon: str(fd, "icon"),
      order: num(fd, "order"),
    };
    if (id) await prisma.processStep.update({ where: { id }, data });
    else await prisma.processStep.create({ data });
    revalidateAll("/techzadmin/process");
    return "/techzadmin/process?flash=saved";
  });
}

export async function deleteProcess(fd: FormData) {
  await requireAdmin();
  await prisma.processStep.deleteMany({ where: { id: str(fd, "id") } });
  revalidateAll("/techzadmin/process");
}

// ============================ RESOURCES (catalogs/brochures) ============================
export async function saveResource(fd: FormData) {
  return saving(async () => {
    const id = str(fd, "id");
    const data = {
      title: need(fd, "title", "Title"),
      description: str(fd, "description"),
      kind: str(fd, "kind") || "catalog",
      fileUrl: need(fd, "fileUrl", "File"),
      fileSize: str(fd, "fileUrlSize"),
      cover: str(fd, "cover"),
      order: num(fd, "order"),
    };
    if (id) await prisma.resource.update({ where: { id }, data });
    else await prisma.resource.create({ data });
    revalidateAll("/techzadmin/resources");
    return "/techzadmin/resources?flash=saved";
  });
}

export async function deleteResource(fd: FormData) {
  await requireAdmin();
  await prisma.resource.deleteMany({ where: { id: str(fd, "id") } });
  revalidateAll("/techzadmin/resources");
}

// ============================ VALUES ============================
export async function saveValue(fd: FormData) {
  return saving(async () => {
    const id = str(fd, "id");
    const data = {
      icon: str(fd, "icon"),
      title: need(fd, "title", "Title"),
      body: need(fd, "body", "Body"),
      order: num(fd, "order"),
    };
    if (id) await prisma.value.update({ where: { id }, data });
    else await prisma.value.create({ data });
    revalidateAll("/techzadmin/values");
    return "/techzadmin/values?flash=saved";
  });
}

export async function deleteValue(fd: FormData) {
  await requireAdmin();
  await prisma.value.deleteMany({ where: { id: str(fd, "id") } });
  revalidateAll("/techzadmin/values");
}

// ============================ SECTION HEADINGS ============================
export async function saveSections(fd: FormData) {
  return saving(async () => {
    // Only the headings the site shows; the others keep what they have.
    const rows = shownSections.map((key) => ({
      key,
      data: {
        kicker: str(fd, `${key}__kicker`),
        title: need(fd, `${key}__title`, `The title under “${sectionLabels[key]}”`),
        highlight: str(fd, `${key}__highlight`),
        subtitle: str(fd, `${key}__subtitle`),
      },
    }));
    await prisma.$transaction(
      rows.map(({ key, data }) =>
        prisma.sectionHeading.upsert({
          where: { key },
          update: data,
          create: { key, ...data },
        }),
      ),
    );
    revalidateAll("/techzadmin/sections");
    return "/techzadmin/sections?flash=saved";
  });
}

// ============================ SETTINGS ============================
export async function saveSettings(fd: FormData) {
  return saving(async () => {
    const email = need(fd, "email", "Email");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      throw new FormError("The email doesn't look right. Please check it.");
    const data = {
      name: need(fd, "name", "Company name"),
      tagline: need(fd, "tagline", "Tagline"),
      headline: need(fd, "headline", "Main headline"),
      intro: need(fd, "intro", "Intro"),
      email,
      phone: str(fd, "phone"),
      location: str(fd, "location"),
      linkedin: link(fd, "linkedin", "LinkedIn"),
      github: link(fd, "github", "GitHub"),
      twitter: link(fd, "twitter", "X (Twitter)"),
    };
    // Columns the current design doesn't show keep what they have.
    await prisma.setting.upsert({
      where: { id: "default" },
      update: data,
      create: { id: "default", brandMark: site.brandMark, calendly: "", ...data },
    });
    revalidatePath("/", "layout"); // the footer on every page uses these
    return "/techzadmin/settings?flash=saved";
  });
}

// ============================ PASSWORD ============================
export async function changePassword(fd: FormData) {
  return saving(async (user) => {
    const current = String(fd.get("current") ?? "");
    const next = String(fd.get("next") ?? "");
    if (!(await bcrypt.compare(current, user.passwordHash)))
      throw new FormError("Your current password isn't right.");
    if (next.length < MIN_PASSWORD)
      throw new FormError(`Use at least ${MIN_PASSWORD} characters for the new password.`);
    // bcrypt ignores everything after 72 bytes.
    if (Buffer.byteLength(next) > 72)
      throw new FormError("The new password is too long. Use 72 characters or fewer.");
    if (next !== String(fd.get("again") ?? ""))
      throw new FormError("The two new passwords don't match.");
    if (next === current)
      throw new FormError("The new password is the same as the current one.");
    // Every signed-in device is signed out by this: see currentAdmin().
    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash: await bcrypt.hash(next, 12) },
    });
    return "/techzadmin/login?changed=1";
  });
}

// ============================ MESSAGES ============================
export async function setMessageRead(fd: FormData) {
  await requireAdmin();
  // updateMany: no error if it was deleted in another tab.
  await prisma.message.updateMany({
    where: { id: str(fd, "id") },
    data: { read: bool(fd, "read") },
  });
  revalidatePath("/techzadmin", "layout"); // the menu shows the unread count
}

export async function deleteMessage(fd: FormData) {
  await requireAdmin();
  await prisma.message.deleteMany({ where: { id: str(fd, "id") } });
  revalidatePath("/techzadmin", "layout");
}
