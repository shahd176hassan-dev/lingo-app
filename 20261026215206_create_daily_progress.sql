/*
# Create daily_progress table for FitSculpt routine tracking

1. New Tables
- `daily_progress`
  - `id` (uuid, primary key)
  - `date` (date, unique, not null) — the calendar day this record tracks
  - `water_cups` (int, default 0) — number of water cups logged that day
  - `water_goal` (int, default 8) — daily water cup target
  - `workout_done` (boolean, default false) — whether the workout was completed
  - `challenge_day` (int, default 1) — current day in the 30-day challenge (1-30)
  - `challenge_active` (boolean, default true) — whether the 30-day challenge is in progress
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

2. Security
- Single-tenant app (no sign-in). Enable RLS.
- Grant CRUD to `anon` + `authenticated` so the anon-key client can read and write.
- Policies allow all CRUD for anon + authenticated since data is intentionally shared.
*/

CREATE TABLE IF NOT EXISTS daily_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date date UNIQUE NOT NULL DEFAULT CURRENT_DATE,
  water_cups int NOT NULL DEFAULT 0,
  water_goal int NOT NULL DEFAULT 8,
  workout_done boolean NOT NULL DEFAULT false,
  challenge_day int NOT NULL DEFAULT 1,
  challenge_active boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE daily_progress ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON daily_progress TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_daily_progress" ON daily_progress;
CREATE POLICY "anon_select_daily_progress" ON daily_progress FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_daily_progress" ON daily_progress;
CREATE POLICY "anon_insert_daily_progress" ON daily_progress FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_daily_progress" ON daily_progress;
CREATE POLICY "anon_update_daily_progress" ON daily_progress FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_daily_progress" ON daily_progress;
CREATE POLICY "anon_delete_daily_progress" ON daily_progress FOR DELETE
  TO anon, authenticated USING (true);
