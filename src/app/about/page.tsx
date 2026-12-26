import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ConnectButton from "@/components/ConnectButton";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import SectionLink from "@/components/SectionLink";
import {
  AiAgentArt,
  AutomationArt,
  CrmArt,
  DeliveryArt,
  ErpArt,
  FullStackArt,
  ItArt,
  ManufacturingArt,
  PhotographyArt,
  RealEstateArt,
  SchoolArt,
  SecurityArt,
  TeamArt,
  TravelArt,
} from "@/components/AboutArt";
import { Icon } from "@/components/Icons";
import { getServices, getSettings } from "@/lib/queries";

export const revalidate = 600;

const title = "About Us";
const description =
  "TechAgents is a group of software engineers with 100+ years of combined work experience, across cyber security, CRM, ERP, full-stack development and more.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    url: "/about",
    siteName: "TechAgents",
    locale: "en_US",
    title: `${title} — TechAgents`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} — TechAgents`,
    description,
  },
};

const whoWeAre = [
  "We are a dedicated collective of senior software engineers who have spent years building, securing, and scaling software across vastly different IT sectors. Instead of operating in silos, we bring together specialists from cyber security, enterprise resource planning, customer relationship management, and full-stack cloud development.",
  "With over 7 years of individual experience on average and 100+ years of combined hands-on work, we partner directly with businesses to turn complex operational bottlenecks into clean, reliable, and future-proof software systems.",
];

const strengths = [
  "Direct engineer-to-client collaboration",
  "Clean, maintainable system architecture",
  "Built for performance & high availability",
  "Cross-sector problem solving mindset",
];

/** The rest of "Who we are": how we help a client. */
const approach = [
  {
    title: "We study your business first",
    body: "Our team goes in, learns how the work really gets done, and builds custom software where it will make your business better.",
  },
  {
    title: "Easy for your daily workers",
    body: "Simple screens made for the people who use them every day, with repetitive steps automated to save them time.",
  },
  {
    title: "AI agents that work 24 hours",
    body: "We build and set up AI agents that speed up your process, keep going day and night, and keep you posted.",
  },
  {
    title: "Strong security built in",
    body: "We build our products with strong protection against cyber attacks, to help keep your data and your customers safe.",
  },
];

/** `service` is the slug of the matching card on /services. */
const skills = [
  {
    Art: AiAgentArt,
    title: "AI agents",
    body: "Agents that answer, sort and follow up around the clock, then tell you what they did.",
    proof:
      "Our Realtor AI CRM phones new leads by itself and picks up 5 buying signals on every call.",
    service: "ai-agents",
  },
  {
    Art: AutomationArt,
    title: "Automation",
    body: "The checking, tracking and chasing your team does by hand, done for them.",
    proof:
      "Our Goethe Exam Manager checks for new exam dates every 15 minutes and emails when one opens.",
    service: "workflow-automation",
  },
  {
    Art: CrmArt,
    title: "CRM",
    body: "Every lead, customer and conversation in one place, so nobody gets forgotten.",
    proof:
      "Realtor AI CRM scores each lead and leaves the agent 1 manual step: the follow-up.",
    service: "business-software",
  },
  {
    Art: ErpArt,
    title: "ERP",
    body: "Accounts, purchasing and daily operations in one system instead of ten spreadsheets.",
    proof:
      "Aegis ERP covers 6 accounting modules, from invoicing and receipts to the trial balance.",
    service: "business-software",
  },
  {
    Art: SecurityArt,
    title: "Cyber security",
    body: "Finding the weak spots in code and apps, so they can be fixed before someone else finds them.",
    proof:
      "Our Security Scanning Toolkit checks a whole project with 1 command and writes the report.",
    service: "security",
  },
  {
    Art: FullStackArt,
    title: "Full-stack development",
    body: "The screens people use, the servers behind them and the data underneath, built by one team.",
    proof:
      "NetworxHub's staff update their product catalog themselves, and changes go live instantly.",
    service: "websites",
  },
];

const industries = [
  {
    Art: SchoolArt,
    title: "Schools",
    body: "Student records, bookings and alerts that keep themselves up to date.",
  },
  {
    Art: RealEstateArt,
    title: "Real estate",
    body: "AI agents that answer enquiries, qualify leads and follow up.",
  },
  {
    Art: PhotographyArt,
    title: "Photography",
    body: "Bookings, clients and reminders handled without the back and forth.",
  },
  {
    Art: DeliveryArt,
    title: "Delivery services",
    body: "Orders, drivers and customer updates tracked day and night.",
  },
  {
    Art: ManufacturingArt,
    title: "Manufacturing",
    body: "Stock, purchasing and production in one place, with alerts before you run low.",
  },
  {
    Art: TravelArt,
    title: "Travel agencies",
    body: "Fares and bookings watched 24 hours a day, with a message when something changes.",
  },
  {
    Art: ItArt,
    title: "IT companies",
    body: "Support requests sorted and routine tasks handled by AI agents.",
  },
];

export default async function AboutPage() {
  const [settings, services] = await Promise.all([
    getSettings(),
    getServices(),
  ]);

  return (
    <>
      <Navbar settings={settings} />
      <main id="main" tabIndex={-1}>
        <div className="wrap grid items-center gap-12 pb-[clamp(4.5rem,3rem+6vw,9rem)] pt-12 md:pt-[72px] lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <p className="text-[1.0625rem] font-semibold text-accent">
              Who We Are
            </p>
            <h1 className="t-h2 mb-6 mt-3">
              Diverse IT Backgrounds. One Shared Standard of Excellence.
            </h1>
            {whoWeAre.map((text) => (
              <p key={text} className="t-lead mb-5 text-muted">
                {text}
              </p>
            ))}
            <ul className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {strengths.map((text) => (
                <li key={text} className="flex gap-3 font-semibold">
                  <Icon.check
                    width={20}
                    height={20}
                    strokeWidth={2.5}
                    className="mt-0.5 shrink-0 text-accent"
                    aria-hidden
                  />
                  {text}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ConnectButton className="button button-solid">
                Let&apos;s connect
              </ConnectButton>
              <SectionLink href="/#work" className="button button-line">
                See our work
              </SectionLink>
            </div>
          </div>
          <TeamArt className="h-auto w-full max-w-[560px] lg:col-span-6 lg:max-w-none xl:col-span-5 xl:col-start-8" />

          <ul className="grid gap-x-6 gap-y-8 border-t border-border pt-10 sm:grid-cols-2 lg:col-span-12 lg:mt-12 lg:grid-cols-4">
            {approach.map((a) => (
              <li key={a.title}>
                <h2 className="t-title">{a.title}</h2>
                <p className="mt-2 max-w-[44ch] text-muted">{a.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <section aria-label="Our experience" className="ink-field section">
          <div className="wrap grid gap-12 md:grid-cols-12 md:gap-6">
            <Figure className="md:col-span-5" value="7+" unit="years">
              of experience each, on average
            </Figure>
            <Figure className="md:col-span-7" value="100+" unit="years">
              of work experience when you add the whole team together
            </Figure>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2 className="t-h2">What we know best</h2>
            <ul className="section-body grid gap-x-6 gap-y-10 lg:grid-cols-2 lg:gap-y-14">
              {skills.map(({ Art, title, body, proof, service }) => {
                const match = services.find((s) => s.slug === service);
                return (
                  <li
                    key={title}
                    className="grid grid-cols-[96px_minmax(0,1fr)] items-start gap-5 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-6"
                  >
                    <Art className="h-auto w-full" />
                    <div className="max-w-[44ch]">
                      <h3 className="t-title">{title}</h3>
                      <p className="mt-2 text-muted">{body}</p>
                      <p className="mt-3">{proof}</p>
                      {match && (
                        <Link
                          href={`/services#${match.slug}`}
                          className="link mt-1"
                        >
                          {match.title}
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
            <Link href="/services" className="link mt-10">
              See all our services
            </Link>
          </div>
        </section>

        <section className="section bg-surface">
          <div className="wrap">
            <SectionHeading
              title="Where we've worked"
              subtitle="Everywhere we go, we study the work first. Then we build easy-to-use software and AI agents that automate it and keep running 24 hours a day."
            />
            <ul className="section-body grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {industries.map(({ Art, title, body }) => (
                <li key={title}>
                  <Art className="h-auto w-full" />
                  <h3 className="t-title mt-5">{title}</h3>
                  <p className="mt-1 max-w-[40ch] text-muted">{body}</p>
                </li>
              ))}
              <li className="ink-field flex flex-col items-start justify-between gap-8 rounded p-6">
                <div>
                  <h3 className="t-title">And most other industries</h3>
                  <p className="mt-2 text-on-ink">
                    Tell us how yours works and we&apos;ll show you what can be
                    automated.
                  </p>
                </div>
                <ConnectButton className="button button-invert">
                  Let&apos;s connect
                </ConnectButton>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <Footer settings={settings} />
    </>
  );
}

function Figure({
  value,
  unit,
  className,
  children,
}: {
  value: string;
  unit: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <p className={className}>
      <span className="block font-semibold leading-none tracking-[-0.04em]">
        <span className="text-[clamp(5rem,3rem+9vw,11rem)]">{value}</span>{" "}
        <span className="text-[clamp(1.5rem,1rem+2vw,2.75rem)] tracking-[-0.02em]">
          {unit}
        </span>
      </span>{" "}
      <span className="t-lead mt-4 block max-w-[30ch] text-on-ink">
        {children}
      </span>
    </p>
  );
}
