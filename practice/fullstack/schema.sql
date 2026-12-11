-- My First App teaching schema. Run once in an empty learning database.
BEGIN;
CREATE TABLE services (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug VARCHAR(150) NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title VARCHAR(150) NOT NULL CHECK (btrim(title) <> ''),
  description TEXT NOT NULL DEFAULT '',
  icon VARCHAR(40) NOT NULL,
  accent VARCHAR(20) NOT NULL
);
CREATE TABLE service_features (
  service_id INTEGER NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  position INTEGER NOT NULL CHECK (position >= 0),
  feature TEXT NOT NULL CHECK (btrim(feature) <> ''),
  PRIMARY KEY (service_id, position)
);
COMMIT;
