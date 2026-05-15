/*
  # Create risk_checks table for SUPLAR

  1. New Tables
    - `risk_checks`
      - `id` (uuid, primary key)
      - `location` (text, the city or community entered)
      - `climate_condition` (text, one of: Normal, Heavy Rain, Flooding, Extreme Heat)
      - `risk_level` (text, one of: Low, Medium, High)
      - `children_affected` (integer, optional count)
      - `created_at` (timestamptz, default now())

  2. Security
    - Enable RLS on `risk_checks` table
    - Allow anyone to insert (no auth required per spec)
    - Allow anyone to read (no auth required per spec)
    - No update or delete policies (history is immutable)

  3. Notes
    - This table stores risk check history for the SUPLAR app
    - No authentication is required as per the MVP spec
    - Data is also cached in localStorage for offline use
*/

CREATE TABLE IF NOT EXISTS risk_checks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  location text NOT NULL DEFAULT '',
  climate_condition text NOT NULL DEFAULT 'Normal',
  risk_level text NOT NULL DEFAULT 'Low',
  children_affected integer,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE risk_checks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert risk checks"
  ON risk_checks FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can read risk checks"
  ON risk_checks FOR SELECT
  TO anon, authenticated
  USING (true);
