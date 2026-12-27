import { prisma } from "@/lib/prisma";
import { site } from "@/data/site";
import { requireSignIn } from "@/lib/session";
import { PageHeader, Field, Textarea, Card } from "../../_components/ui";
import { AdminForm } from "../../_components/AdminForm";
import { SubmitButton } from "../../_components/SubmitButton";
import { saveSettings } from "../../actions";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  await requireSignIn();
  // If this can't be read the page says so. Showing the built-in details
  // instead would save them over the real ones.
  const v = (await prisma.setting.findUnique({ where: { id: "default" } })) ?? site;

  return (
    <div>
      <PageHeader
        title="Site settings"
        subtitle="Your company name, homepage words and contact details."
      />
      <AdminForm action={saveSettings}>
        <Card>
          <h2 className="mb-4 font-semibold">Company</h2>
          <div className="space-y-4">
            <Field label="Company name" name="name" defaultValue={v.name} required hint="In the copyright line and the homepage's Google title. The logo doesn't change." />
            <Field label="Tagline" name="tagline" defaultValue={v.tagline} required hint="Under the logo at the bottom of every page." />
          </div>
        </Card>
        <Card>
          <h2 className="mb-4 font-semibold">Top of the homepage</h2>
          <div className="space-y-4">
            <Textarea label="Main headline" name="headline" defaultValue={v.headline} rows={2} required />
            <Textarea label="Intro" name="intro" defaultValue={v.intro} rows={4} required hint="Under the headline, and in Google results." />
          </div>
        </Card>
        <Card>
          <h2 className="mb-4 font-semibold">Contact details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Email" name="email" type="email" defaultValue={v.email} required />
            <Field label="Phone" name="phone" type="tel" defaultValue={v.phone} />
            <Field label="Location" name="location" defaultValue={v.location} />
          </div>
        </Card>
        <Card>
          <h2 className="font-semibold">Social links</h2>
          <p className="mb-4 mt-1 text-sm text-muted">
            Icons at the bottom of every page. Leave one empty to hide it.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="LinkedIn" name="linkedin" defaultValue={v.linkedin} />
            <Field label="X (Twitter)" name="twitter" defaultValue={v.twitter} />
            <Field label="GitHub" name="github" defaultValue={v.github} />
          </div>
        </Card>
        <SubmitButton>Save settings</SubmitButton>
      </AdminForm>
    </div>
  );
}
