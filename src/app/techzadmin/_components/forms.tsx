import Link from "next/link";
import { Field, Textarea, Toggle, Card, Select } from "./ui";
import { AdminForm, type SaveResult } from "./AdminForm";
import { SubmitButton } from "./SubmitButton";
import { ImageField } from "./ImageField";
import { GalleryField } from "./GalleryField";
import { VideoField } from "./VideoField";
import { FileField } from "./FileField";

type SaveAction = (fd: FormData) => Promise<SaveResult>;

function Actions({ cancelHref }: { cancelHref: string }) {
  return (
    <div className="flex items-center gap-3 pt-2">
      <SubmitButton />
      <Link href={cancelHref} className="btn btn-ghost">
        Cancel
      </Link>
    </div>
  );
}

/** New items go to the end of the list unless told otherwise. */
function Order({ record, nextOrder = 0 }: { record?: { order?: number }; nextOrder?: number }) {
  return (
    <Field label="Position" name="order" type="number" defaultValue={record?.order ?? nextOrder} hint="Lower numbers come first." />
  );
}

const j = (v: unknown): string =>
  Array.isArray(v) ? (v as unknown[]).join(", ") : "";

// ---------------- Member ----------------
type MemberRow = {
  id?: string; name?: string; role?: string; bio?: string; photo?: string;
  skills?: unknown; linkedin?: string | null; github?: string | null;
  twitter?: string | null; order?: number;
};
export function MemberForm({ record, nextOrder, action }: { record?: MemberRow; nextOrder?: number; action: SaveAction }) {
  return (
    <Card>
      <AdminForm action={action}>
        {record?.id && <input type="hidden" name="id" defaultValue={record.id} />}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" name="name" defaultValue={record?.name} required />
          <Field label="Role" name="role" defaultValue={record?.role} required />
        </div>
        <Textarea label="Bio" name="bio" defaultValue={record?.bio} required />
        <ImageField label="Photo" name="photo" defaultValue={record?.photo} folder="team" aspect="aspect-[4/5]" required />
        <Field label="Skills" name="skills" defaultValue={j(record?.skills)} hint="Comma-separated, e.g. TypeScript, Next.js, AWS" />
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="LinkedIn URL" name="linkedin" defaultValue={record?.linkedin ?? ""} />
          <Field label="GitHub URL" name="github" defaultValue={record?.github ?? ""} />
          <Field label="X (Twitter) URL" name="twitter" defaultValue={record?.twitter ?? ""} />
        </div>
        <Order record={record} nextOrder={nextOrder} />
        <Actions cancelHref="/techzadmin/team" />
      </AdminForm>
    </Card>
  );
}

// ---------------- Project ----------------
type ProjectRow = {
  id?: string; title?: string; category?: string; year?: string;
  summary?: string; cover?: string; gallery?: unknown; demoVideo?: string;
  tags?: unknown; client?: string;
  challenge?: string; solution?: string; results?: unknown;
  order?: number;
};
export function ProjectForm({ record, nextOrder, action }: { record?: ProjectRow; nextOrder?: number; action: SaveAction }) {
  const results = Array.isArray(record?.results)
    ? (record!.results as { value: string; label: string }[])
        .map((r) => `${r.value} | ${r.label}`)
        .join("\n")
    : "";
  return (
    <Card>
      <AdminForm action={action}>
        {record?.id && <input type="hidden" name="id" defaultValue={record.id} />}
        <Field label="Title" name="title" defaultValue={record?.title} required />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Category" name="category" defaultValue={record?.category} required hint="e.g. E-commerce Platform" />
          <Field label="Year" name="year" defaultValue={record?.year} required />
        </div>
        <Textarea label="Summary" name="summary" defaultValue={record?.summary} rows={2} required />
        <ImageField label="Cover image" name="cover" defaultValue={record?.cover} folder="projects" required />
        <GalleryField
          label="Gallery images"
          name="gallery"
          defaultValue={Array.isArray(record?.gallery) ? (record!.gallery as string[]) : []}
          folder="projects"
          max={4}
        />
        <VideoField label="Demo video" name="demoVideo" defaultValue={record?.demoVideo ?? ""} folder="projects" />
        <Field label="Tags" name="tags" defaultValue={j(record?.tags)} hint="Separate with commas, e.g. Next.js, AI" />
        <Field label="Client" name="client" defaultValue={record?.client} />
        <Textarea label="The challenge" name="challenge" defaultValue={record?.challenge} />
        <Textarea label="What we built" name="solution" defaultValue={record?.solution} />
        <Textarea label="Results" name="results" defaultValue={results} hint="One per line, with | between the number and what it means, e.g. 15 min | Automated check interval. The first one is shown largest." />
        <Order record={record} nextOrder={nextOrder} />
        <Actions cancelHref="/techzadmin/projects" />
      </AdminForm>
    </Card>
  );
}

// ---------------- Service ----------------
type ServiceRow = {
  id?: string; title?: string; summary?: string; cover?: string;
  includes?: unknown; projects?: unknown; order?: number;
};
export function ServiceForm({
  record,
  projects,
  nextOrder,
  action,
}: {
  record?: ServiceRow;
  projects: { slug: string; title: string }[];
  nextOrder?: number;
  action: SaveAction;
}) {
  const includes = Array.isArray(record?.includes) ? (record.includes as string[]).join("\n") : "";
  const chosen = Array.isArray(record?.projects) ? (record.projects as string[]) : [];
  return (
    <Card>
      <AdminForm action={action}>
        {record?.id && <input type="hidden" name="id" defaultValue={record.id} />}
        <Field label="Title" name="title" defaultValue={record?.title} required hint="e.g. Workflow automation" />
        <Textarea label="Description" name="summary" defaultValue={record?.summary} rows={3} required hint="One or two sentences shown under the title." />
        <Textarea label="What's included" name="includes" defaultValue={includes} rows={4} hint="One per line. Three short lines look best." />
        <fieldset>
          <legend className="mb-1.5 text-sm font-medium text-foreground">Matching projects</legend>
          <div className="grid gap-2 rounded-lg border border-slate-300 bg-white p-3 sm:grid-cols-2">
            {projects.map((p) => (
              <label key={p.slug} className="flex items-center gap-2.5 text-sm">
                <input
                  type="checkbox"
                  name="projects"
                  value={p.slug}
                  defaultChecked={chosen.includes(p.slug)}
                  className="h-4 w-4 shrink-0 accent-accent [color-scheme:light]"
                />
                {p.title}
              </label>
            ))}
          </div>
          <span className="mt-1 block text-xs text-faint">Shown as links to the case studies. Leave all unticked to hide them.</span>
        </fieldset>
        <ImageField label="Picture (optional)" name="cover" defaultValue={record?.cover} folder="services" hint="If empty, the first ticked project's picture is used." />
        <Order record={record} nextOrder={nextOrder} />
        <Actions cancelHref="/techzadmin/services" />
      </AdminForm>
    </Card>
  );
}

// ---------------- Post ----------------
type PostRow = {
  id?: string; slug?: string; title?: string; excerpt?: string; date?: Date | string;
  readingTime?: string; category?: string; cover?: string; author?: string;
  content?: unknown; published?: boolean; order?: number;
};
export function PostForm({ record, nextOrder = 0, action }: { record?: PostRow; nextOrder?: number; action: SaveAction }) {
  const dateVal = record?.date
    ? (record.date instanceof Date ? record.date : new Date(record.date))
        .toISOString()
        .slice(0, 10)
    : "";
  const content = Array.isArray(record?.content)
    ? (record!.content as string[]).join("\n")
    : "";
  return (
    <Card>
      <AdminForm action={action}>
        {record?.id && <input type="hidden" name="id" defaultValue={record.id} />}
        <Field label="Title" name="title" defaultValue={record?.title} required />
        <Field
          label="Web address"
          name="slug"
          defaultValue={record?.slug}
          hint={record?.id ? "The part after techagentz.online/blog/. Changing it breaks links you've already shared." : "The part after techagentz.online/blog/. Leave empty to make it from the title."}
        />
        <Textarea label="Short description" name="excerpt" defaultValue={record?.excerpt} rows={2} required />
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Date" name="date" type="date" defaultValue={dateVal} hint={record?.id ? undefined : "Leave empty for today."} />
          <Field label="Reading time" name="readingTime" defaultValue={record?.readingTime} hint="Leave empty to work it out." />
          <Field label="Category" name="category" defaultValue={record?.category} />
        </div>
        <Field label="Author" name="author" defaultValue={record?.author ?? "TechAgentz"} required />
        <ImageField label="Cover image" name="cover" defaultValue={record?.cover} folder="blog" required />
        <Textarea label="Content" name="content" defaultValue={content} rows={14} required hint="One paragraph per line. Start a line with ## for a heading. For a picture, use ![description](link to the picture) on its own line." />
        <Field label="Position" name="order" type="number" defaultValue={record?.order ?? nextOrder} hint="Lower numbers come first. Posts with the same number go newest first." />
        <Toggle label="Published (untick to keep it as a draft)" name="published" defaultChecked={record?.published ?? true} />
        <Actions cancelHref="/techzadmin/blog" />
      </AdminForm>
    </Card>
  );
}

// ---------------- Testimonial ----------------
type TestimonialRow = {
  id?: string; quote?: string; name?: string; role?: string; company?: string;
  avatar?: string; order?: number;
};
export function TestimonialForm({ record, nextOrder, action }: { record?: TestimonialRow; nextOrder?: number; action: SaveAction }) {
  return (
    <Card>
      <AdminForm action={action}>
        {record?.id && <input type="hidden" name="id" defaultValue={record.id} />}
        <Textarea label="Quote" name="quote" defaultValue={record?.quote} required />
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Name" name="name" defaultValue={record?.name} required />
          <Field label="Role" name="role" defaultValue={record?.role} />
          <Field label="Company" name="company" defaultValue={record?.company} />
        </div>
        <ImageField label="Photo (optional)" name="avatar" defaultValue={record?.avatar} folder="avatars" aspect="aspect-square" />
        <Order record={record} nextOrder={nextOrder} />
        <Actions cancelHref="/techzadmin/testimonials" />
      </AdminForm>
    </Card>
  );
}

// ---------------- Expertise ----------------
type ExpertiseRow = {
  id?: string; title?: string; skills?: unknown; order?: number;
};
export function ExpertiseForm({ record, nextOrder, action }: { record?: ExpertiseRow; nextOrder?: number; action: SaveAction }) {
  const skills = Array.isArray(record?.skills)
    ? (record!.skills as { name: string }[])
        .map((s) => s.name)
        .join("\n")
    : "";
  return (
    <Card>
      <AdminForm action={action}>
        {record?.id && <input type="hidden" name="id" defaultValue={record.id} />}
        <Field label="Title" name="title" defaultValue={record?.title} required />
        <Textarea label="Skills" name="skills" defaultValue={skills} rows={5} hint="One per line, e.g. React & Next.js" />
        <Order record={record} nextOrder={nextOrder} />
        <Actions cancelHref="/techzadmin/expertise" />
      </AdminForm>
    </Card>
  );
}

// ---------------- Process ----------------
type ProcessRow = {
  id?: string; step?: string; title?: string; body?: string; icon?: string; order?: number;
};
export function ProcessForm({ record, nextOrder, action }: { record?: ProcessRow; nextOrder?: number; action: SaveAction }) {
  return (
    <Card>
      <AdminForm action={action}>
        {record?.id && <input type="hidden" name="id" defaultValue={record.id} />}
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Step" name="step" defaultValue={record?.step} hint="e.g. 01" />
          <Field label="Title" name="title" defaultValue={record?.title} required />
          <Field label="Icon" name="icon" defaultValue={record?.icon} hint="search, pen, code, rocket, trend" />
        </div>
        <Textarea label="Body" name="body" defaultValue={record?.body} required />
        <Order record={record} nextOrder={nextOrder} />
        <Actions cancelHref="/techzadmin/process" />
      </AdminForm>
    </Card>
  );
}

// ---------------- Resource (catalog / brochure) ----------------
type ResourceRow = {
  id?: string; title?: string; description?: string; kind?: string;
  fileUrl?: string; cover?: string; fileSize?: string; order?: number;
};
export function ResourceForm({ record, nextOrder, action }: { record?: ResourceRow; nextOrder?: number; action: SaveAction }) {
  return (
    <Card>
      <AdminForm action={action}>
        {record?.id && <input type="hidden" name="id" defaultValue={record.id} />}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Title" name="title" defaultValue={record?.title} required hint="e.g. 2026 Product Catalog" />
          <Select
            label="Type"
            name="kind"
            defaultValue={record?.kind ?? "catalog"}
            options={[
              { value: "catalog", label: "Catalog" },
              { value: "brochure", label: "Brochure" },
              { value: "other", label: "Other" },
            ]}
          />
        </div>
        <Textarea label="Description" name="description" defaultValue={record?.description} rows={2} hint="Shown under the title on the site." />
        <FileField
          label="File"
          name="fileUrl"
          defaultValue={record?.fileUrl}
          defaultSize={record?.fileSize}
          folder="resources"
          required
        />
        <ImageField label="Cover thumbnail" name="cover" defaultValue={record?.cover} folder="resources" aspect="aspect-[4/5]" />
        <Order record={record} nextOrder={nextOrder} />
        <Actions cancelHref="/techzadmin/resources" />
      </AdminForm>
    </Card>
  );
}

// ---------------- Value (About cards) ----------------
type ValueRow = {
  id?: string; icon?: string; title?: string; body?: string; order?: number;
};
export function ValueForm({ record, nextOrder, action }: { record?: ValueRow; nextOrder?: number; action: SaveAction }) {
  return (
    <Card>
      <AdminForm action={action}>
        {record?.id && <input type="hidden" name="id" defaultValue={record.id} />}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Title" name="title" defaultValue={record?.title} required />
          <Field label="Icon" name="icon" defaultValue={record?.icon} hint="target, layers, shield, zap, sparkles, trend" />
        </div>
        <Textarea label="Body" name="body" defaultValue={record?.body} required />
        <Order record={record} nextOrder={nextOrder} />
        <Actions cancelHref="/techzadmin/values" />
      </AdminForm>
    </Card>
  );
}
