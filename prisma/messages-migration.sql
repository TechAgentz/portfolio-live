-- ============================================================
-- Contact form messages, read in the admin panel (added 2026-12-27).
-- Run this ONCE in Supabase → SQL Editor (New query → paste → Run), BEFORE
-- deploying the code that uses it. Only adds a new table; safe to re-run.
-- ============================================================
CREATE TABLE IF NOT EXISTS "Message" (
  "id"        TEXT NOT NULL,
  "name"      TEXT NOT NULL,
  "email"     TEXT NOT NULL,
  "company"   TEXT NOT NULL DEFAULT '',
  "budget"    TEXT NOT NULL DEFAULT '',
  "message"   TEXT NOT NULL DEFAULT '',
  "read"      BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Message_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "Message_createdAt_idx" ON "Message"("createdAt");
-- Keeps people's details private: only the site's own server can read them.
ALTER TABLE "Message" ENABLE ROW LEVEL SECURITY;
