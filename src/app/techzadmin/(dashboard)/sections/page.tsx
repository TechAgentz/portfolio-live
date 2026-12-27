import { prisma } from "@/lib/prisma";
import { sectionDefaults, shownSections, sectionLabels } from "@/data/sections";
import { requireSignIn } from "@/lib/session";
import { PageHeader, Field, Textarea, Card } from "../../_components/ui";
import { AdminForm } from "../../_components/AdminForm";
import { SubmitButton } from "../../_components/SubmitButton";
import { saveSections } from "../../actions";

export const dynamic = "force-dynamic";

export default async function SectionsPage() {
  await requireSignIn();
  // If this can't be read the page says so. Showing the built-in words instead
  // would save them over the real ones.
  const rows = await prisma.sectionHeading.findMany();
  const byKey = new Map(rows.map((r) => [r.key, r]));

  return (
    <div>
      <PageHeader
        title="Section Headings"
        subtitle="The words above each section of your site."
      />
      <AdminForm action={saveSections}>
        {shownSections.map((key) => {
          const v = byKey.get(key) ?? sectionDefaults[key];
          return (
            <Card key={key}>
              <h2 className="mb-3 font-display text-base font-semibold">
                {sectionLabels[key]}
              </h2>
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Small label" name={`${key}__kicker`} defaultValue={v.kicker} />
                  {key === "expertise" || key === "contact" ? (
                    <input type="hidden" name={`${key}__highlight`} value={v.highlight} />
                  ) : (
                    <Field label="Words in blue" name={`${key}__highlight`} defaultValue={v.highlight} hint="Copy them exactly from the title." />
                  )}
                </div>
                <Field label="Title" name={`${key}__title`} defaultValue={v.title} required />
                <Textarea label="Subtitle" name={`${key}__subtitle`} defaultValue={v.subtitle} rows={2} />
              </div>
            </Card>
          );
        })}
        <div className="sticky bottom-4 flex justify-end">
          <SubmitButton>Save all headings</SubmitButton>
        </div>
      </AdminForm>
    </div>
  );
}
