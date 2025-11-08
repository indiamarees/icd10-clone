CREATE TABLE IF NOT EXISTS codes (
  id SERIAL PRIMARY KEY,
  fy VARCHAR(20) NOT NULL,
  code VARCHAR(32) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(32) NOT NULL,
  notes TEXT
);
CREATE UNIQUE INDEX IF NOT EXISTS ux_codes_fy_code ON codes(fy, code);
