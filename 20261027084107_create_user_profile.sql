/*
# Create user_profile table for FitSculpt profile & settings

1. New Tables
- `user_profile`
  - `id` (uuid, primary key)
  - `name` (text, nullable) — user's display name
  - `weight_kg` (numeric, nullable) — weight in kilograms
  - `height_cm` (numeric, nullable) — height in centimeters
  - `fitness_goal` (text, nullable) — one of: 'fatburn', 'bulk', 'fitness', 'cardio', null
  - `notifications_enabled` (boolean, default true) — master toggle for push notifications
  - `workout_reminders` (boolean, default true) — daily workout reminder toggle
  - `water_reminders` (boolean, default true) — water intake reminder toggle
  - `units_metric` (boolean, default true) — metric (kg/cm) vs imperial (lb/ft)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

2. Security
- Single-tenant app (no sign-in). Enable RLS.
- Grant CRUD to `anon` + `authenticated` so the anon-key client can read and write.
- Policies allow all CRUD for anon + authenticated since data is intentionally shared (single-user app).
*/

CREATE TABLE IF NOT EXISTS user_profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text,
  weight_kg numeric,
  height_cm numeric,
  fitness_goal text,
  notifications_enabled boolean NOT NULL DEFAULT true,
  workout_reminders boolean NOT NULL DEFAULT true,
  water_reminders boolean NOT NULL DEFAULT true,
  units_metric boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_profile ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON user_profile TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_user_profile" ON user_profile;
CREATE POLICY "anon_select_user_profile" ON user_profile FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_user_profile" ON user_profile;
CREATE POLICY "anon_insert_user_profile" ON user_profile FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_user_profile" ON user_profile;
CREATE POLICY "anon_update_user_profile" ON user_profile FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_user_profile" ON user_profile;
CREATE POLICY "anon_delete_user_profile" ON user_profile FOR DELETE
  TO anon, authenticated USING (true);
