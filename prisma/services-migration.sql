-- ============================================================
-- Services, editable in the admin panel (added 2026-12-27).
-- Run this ONCE in Supabase → SQL Editor (New query → paste → Run), BEFORE
-- deploying the code that uses it. Only adds a new table; safe to re-run.
-- ============================================================
CREATE TABLE IF NOT EXISTS "Service" (
  "id"        TEXT NOT NULL,
  "slug"      TEXT NOT NULL,
  "title"     TEXT NOT NULL,
  "summary"   TEXT NOT NULL,
  "cover"     TEXT NOT NULL DEFAULT '',
  "includes"  JSONB NOT NULL DEFAULT '[]',
  "projects"  JSONB NOT NULL DEFAULT '[]',
  "order"     INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Service_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "Service_slug_key" ON "Service"("slug");
ALTER TABLE "Service" ENABLE ROW LEVEL SECURITY;

-- The first six services (only if the table is empty)
INSERT INTO "Service" ("id","slug","title","summary","cover","includes","projects","order")
SELECT gen_random_uuid()::text, v.* FROM (VALUES
  ('ai-agents', 'AI agents & assistants',
   'AI that qualifies leads, sorts your messages and handles routine work, so your team only steps in when it matters.',
   'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?auto=format&fit=crop&w=1200&q=80',
   '["Lead qualification calls and scoring","WhatsApp and Instagram message handling","Daily briefings and task tracking"]'::jsonb,
   '["realtor-ai-crm","command-deck"]'::jsonb, 0),
  ('business-software', 'Business software',
   'Custom ERP and CRM systems for accounting, sales and daily operations, built around the way you already work.',
   '/projects/aegis-erp.jpg',
   '["Accounting, invoicing and reports","Lead and customer management","Purchase orders and printed documents"]'::jsonb,
   '["aegis-erp","realtor-ai-crm","lpo-estimator"]'::jsonb, 1),
  ('workflow-automation', 'Workflow automation',
   'We automate the checking, tracking and chasing your team does by hand, and alert you the moment something changes.',
   'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
   '["Website, price and availability monitoring","Email and SMS alerts","Scheduled jobs that run unattended"]'::jsonb,
   '["goethe-exam-manager","phone-price-tracker","travel-price-tracker"]'::jsonb, 2),
  ('websites', 'Websites & product catalogs',
   'Fast websites your own staff can update, with customer enquiries arriving where you already read them.',
   '/projects/networxhub-catalog.png',
   '["Product catalogs and company sites","An admin panel for non-technical staff","WhatsApp and email enquiries"]'::jsonb,
   '["networxhub-catalog"]'::jsonb, 3),
  ('ai-marketing', 'AI marketing tools',
   'Describe your business once, then create social posts, sales copy and marketing content whenever you need it.',
   '/projects/growth-agent.jpg',
   '["Content written from your brand profile","Social, sales and marketing copy","A history of everything, ready to reuse"]'::jsonb,
   '["growth-agent"]'::jsonb, 4),
  ('security', 'Security checks',
   'We scan your code and apps for weaknesses, so you can fix them before someone else finds them.',
   'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
   '["Code scans for common vulnerabilities","Checks for exposed passwords and keys","AI-driven penetration testing with a report"]'::jsonb,
   '["security-toolkit"]'::jsonb, 5)
) AS v
WHERE NOT EXISTS (SELECT 1 FROM "Service");
