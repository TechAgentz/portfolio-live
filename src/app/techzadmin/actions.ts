"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { sectionOrder } from "@/data/sections";

// ------------------------------------------------------------------
// Guard — every mutation requires an authenticated admin session.
// ------------------------------------------------------------------
async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Unauthorized");
}

function revalidateAll(listPath: string) {
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/blog", "layout");
  revalidatePath(listPath);
}

// ------------------------------------------------------------------
// FormData parsing helpers
// ------------------------------------------------------------------
const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const num = (fd: FormData, k: string, d = 0) => {
  const n = Number(fd.get(k));
  return Number.isFinite(n) ? n : d;
};
const bool = (fd: FormData, k: string) => fd.get(k) === "on" || fd.get(k) === "true";
const csv = (s: string) =>
  s.split(",").map((t) => t.trim()).filter(Boolean);
const lines = (s: string) =>
  s.split("\n").map((l) => l.trim()).filter(Boolean);
const nullable = (s: string) => (s === "" ? null : s);

// ============================ MEMBERS ============================
export async function saveMember(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  const data = {
    name: str(fd, "name"),
    role: str(fd, "role"),
    bio: str(fd, "bio"),
    photo: str(fd, "photo"),
    skills: csv(str(fd, "skills")),
    linkedin: nullable(str(fd, "linkedin")),
    github: nullable(str(fd, "github")),
    twitter: nullable(str(fd, "twitter")),
    order: num(fd, "order"),
  };
  if (id) await prisma.member.update({ where: { id }, data });
  else await prisma.member.create({ data });
  revalidateAll("/techzadmin/team");
  redirect("/techzadmin/team?flash=saved");
}

export async function deleteMember(fd: FormData) {
  await requireAdmin();
  await prisma.member.delete({ where: { id: str(fd, "id") } });
  revalidateAll("/techzadmin/team");
}

// ============================ PROJECTS ============================
export async function saveProject(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  const results = lines(str(fd, "results")).map((l) => {
    const [value, label] = l.split("|").map((x) => x.trim());
    return { value: value ?? "", label: label ?? "" };
  });
  let gallery: string[] = [];
  try {
    const parsed = JSON.parse(str(fd, "gallery") || "[]");
    if (Array.isArray(parsed)) gallery = parsed.filter((x) => typeof x === "string");
  } catch {
    gallery = [];
  }
  const data = {
    slug: str(fd, "slug"),
    title: str(fd, "title"),
    category: str(fd, "category"),
    year: str(fd, "year"),
    summary: str(fd, "summary"),
    cover: str(fd, "cover"),
    gallery,
    demoVideo: str(fd, "demoVideo"),
    tags: csv(str(fd, "tags")),
    client: str(fd, "client"),
    services: csv(str(fd, "services")),
    challenge: str(fd, "challenge"),
    solution: str(fd, "solution"),
    results,
    order: num(fd, "order"),
  };
  if (id) await prisma.project.update({ where: { id }, data });
  else await prisma.project.create({ data });
  revalidateAll("/techzadmin/projects");
  redirect("/techzadmin/projects?flash=saved");
}

export async function deleteProject(fd: FormData) {
  await requireAdmin();
  await prisma.project.delete({ where: { id: str(fd, "id") } });
  revalidateAll("/techzadmin/projects");
}

// ============================ SERVICES ============================
/** An unused slug for a new service, e.g. "ai-agents" then "ai-agents-2". */
async function serviceSlug(title: string) {
  const base =
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "service";
  const rows = await prisma.service.findMany({ select: { slug: true } });
  const taken = new Set(rows.map((r) => r.slug));
  let slug = base;
  for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
  return slug;
}

export async function saveService(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  const data = {
    title: str(fd, "title"),
    summary: str(fd, "summary"),
    cover: str(fd, "cover"),
    includes: lines(str(fd, "includes")),
    projects: fd.getAll("projects").map(String),
    order: num(fd, "order"),
  };
  // The slug stays put when a service is renamed, so shared links keep working.
  if (id) await prisma.service.update({ where: { id }, data });
  else
    await prisma.service.create({
      data: { ...data, slug: await serviceSlug(data.title) },
    });
  revalidatePath("/", "layout"); // the footer on every page lists the services
  redirect("/techzadmin/services?flash=saved");
}

export async function deleteService(fd: FormData) {
  await requireAdmin();
  await prisma.service.delete({ where: { id: str(fd, "id") } });
  revalidatePath("/", "layout");
}

// ============================ POSTS ============================
export async function savePost(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  const dateStr = str(fd, "date");
  const data = {
    slug: str(fd, "slug"),
    title: str(fd, "title"),
    excerpt: str(fd, "excerpt"),
    date: dateStr ? new Date(dateStr) : new Date(),
    readingTime: str(fd, "readingTime") || "5 min read",
    category: str(fd, "category"),
    cover: str(fd, "cover"),
    author: str(fd, "author"),
    content: lines(str(fd, "content")),
    published: bool(fd, "published"),
    order: num(fd, "order"),
  };
  if (id) await prisma.post.update({ where: { id }, data });
  else await prisma.post.create({ data });
  revalidateAll("/techzadmin/blog");
  redirect("/techzadmin/blog?flash=saved");
}

export async function deletePost(fd: FormData) {
  await requireAdmin();
  await prisma.post.delete({ where: { id: str(fd, "id") } });
  revalidateAll("/techzadmin/blog");
}

// ============================ TESTIMONIALS ============================
export async function saveTestimonial(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  const data = {
    quote: str(fd, "quote"),
    name: str(fd, "name"),
    role: str(fd, "role"),
    company: str(fd, "company"),
    avatar: str(fd, "avatar"),
    order: num(fd, "order"),
  };
  if (id) await prisma.testimonial.update({ where: { id }, data });
  else await prisma.testimonial.create({ data });
  revalidateAll("/techzadmin/testimonials");
  redirect("/techzadmin/testimonials?flash=saved");
}

export async function deleteTestimonial(fd: FormData) {
  await requireAdmin();
  await prisma.testimonial.delete({ where: { id: str(fd, "id") } });
  revalidateAll("/techzadmin/testimonials");
}

// ============================ EXPERTISE ============================
export async function saveExpertise(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  const skills = lines(str(fd, "skills")).map((l) => {
    const [name, level] = l.split("|").map((x) => x.trim());
    return { name: name ?? "", level: Number(level) || 0 };
  });
  const data = {
    title: str(fd, "title"),
    icon: str(fd, "icon"),
    skills,
    order: num(fd, "order"),
  };
  if (id) await prisma.expertiseGroup.update({ where: { id }, data });
  else await prisma.expertiseGroup.create({ data });
  revalidateAll("/techzadmin/expertise");
  redirect("/techzadmin/expertise?flash=saved");
}

export async function deleteExpertise(fd: FormData) {
  await requireAdmin();
  await prisma.expertiseGroup.delete({ where: { id: str(fd, "id") } });
  revalidateAll("/techzadmin/expertise");
}

// ============================ PROCESS ============================
export async function saveProcess(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  const data = {
    step: str(fd, "step"),
    title: str(fd, "title"),
    body: str(fd, "body"),
    icon: str(fd, "icon"),
    order: num(fd, "order"),
  };
  if (id) await prisma.processStep.update({ where: { id }, data });
  else await prisma.processStep.create({ data });
  revalidateAll("/techzadmin/process");
  redirect("/techzadmin/process?flash=saved");
}

export async function deleteProcess(fd: FormData) {
  await requireAdmin();
  await prisma.processStep.delete({ where: { id: str(fd, "id") } });
  revalidateAll("/techzadmin/process");
}

// ============================ RESOURCES (catalogs/brochures) ============================
export async function saveResource(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  const data = {
    title: str(fd, "title"),
    description: str(fd, "description"),
    kind: str(fd, "kind") || "catalog",
    fileUrl: str(fd, "fileUrl"),
    fileSize: str(fd, "fileUrlSize"),
    cover: str(fd, "cover"),
    order: num(fd, "order"),
  };
  if (id) await prisma.resource.update({ where: { id }, data });
  else await prisma.resource.create({ data });
  revalidateAll("/techzadmin/resources");
  redirect("/techzadmin/resources?flash=saved");
}

export async function deleteResource(fd: FormData) {
  await requireAdmin();
  await prisma.resource.delete({ where: { id: str(fd, "id") } });
  revalidateAll("/techzadmin/resources");
}

// ============================ VALUES ============================
export async function saveValue(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  const data = {
    icon: str(fd, "icon"),
    title: str(fd, "title"),
    body: str(fd, "body"),
    order: num(fd, "order"),
  };
  if (id) await prisma.value.update({ where: { id }, data });
  else await prisma.value.create({ data });
  revalidateAll("/techzadmin/values");
  redirect("/techzadmin/values?flash=saved");
}

export async function deleteValue(fd: FormData) {
  await requireAdmin();
  await prisma.value.delete({ where: { id: str(fd, "id") } });
  revalidateAll("/techzadmin/values");
}

// ============================ SECTION HEADINGS ============================
export async function saveSections(fd: FormData) {
  await requireAdmin();
  for (const [i, key] of sectionOrder.entries()) {
    const data = {
      kicker: str(fd, `${key}__kicker`),
      title: str(fd, `${key}__title`),
      highlight: str(fd, `${key}__highlight`),
      subtitle: str(fd, `${key}__subtitle`),
      order: i,
    };
    await prisma.sectionHeading.upsert({
      where: { key },
      update: data,
      create: { key, ...data },
    });
  }
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/techzadmin/sections");
  redirect("/techzadmin/sections?flash=saved");
}

// ============================ SETTINGS ============================
export async function saveSettings(fd: FormData) {
  await requireAdmin();
  const stats = lines(str(fd, "stats")).map((l) => {
    const [value, suffix, label] = l.split("|").map((x) => x.trim());
    return { value: Number(value) || 0, suffix: suffix ?? "", label: label ?? "" };
  });
  const data = {
    name: str(fd, "name"),
    brandMark: str(fd, "brandMark"),
    tagline: str(fd, "tagline"),
    headline: str(fd, "headline"),
    intro: str(fd, "intro"),
    email: str(fd, "email"),
    phone: str(fd, "phone"),
    location: str(fd, "location"),
    linkedin: str(fd, "linkedin"),
    github: str(fd, "github"),
    twitter: str(fd, "twitter"),
    calendly: str(fd, "calendly"),
    stats,
    heroBadge: str(fd, "heroBadge"),
    mission: str(fd, "mission"),
    aboutText: str(fd, "aboutText"),
    heroImage: str(fd, "heroImage"),
    techStack: csv(str(fd, "techStack")),
  };
  await prisma.setting.upsert({
    where: { id: "default" },
    update: data,
    create: { id: "default", ...data },
  });
  revalidatePath("/", "layout"); // the menu and footer on every page use these
  revalidatePath("/techzadmin/settings");
  redirect("/techzadmin/settings?flash=saved");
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
