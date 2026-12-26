function renderTitle(title: string, highlight?: string) {
  if (!highlight) return title;
  const i = title.indexOf(highlight);
  if (i === -1) return title;
  return (
    <>
      {title.slice(0, i)}
      <span className="text-accent">{highlight}</span>
      {title.slice(i + highlight.length)}
    </>
  );
}

export default function SectionHeading({
  kicker,
  title,
  highlight,
  subtitle,
  as: Heading = "h2",
  tone,
}: {
  kicker?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  /** Accepted for compatibility; every heading is left aligned. */
  align?: "center" | "left";
  as?: "h1" | "h2";
  /** `ink` when the heading sits on a cobalt field. */
  tone?: "ink";
}) {
  const ink = tone === "ink";
  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-6">
      <Heading className="t-h2 lg:col-span-7">
        {ink ? title : renderTitle(title, highlight)}
      </Heading>
      {(kicker || subtitle) && (
        <div className="lg:col-span-5">
          {kicker && <p className="text-[1.0625rem] font-semibold">{kicker}</p>}
          {subtitle && (
            <p className={`t-lead ${ink ? "text-on-ink" : "text-muted"}`}>
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
