<!-- Generated from tracks/fullstack-spring-boot/fs15-ddl-and-constraints.mdx. Edit the MDX source. -->

[Track overview](README.md)

# DDL, keys and constraints

Classroom recap · 10 min read

## Learn

DDL changes structure: CREATE creates an object, ALTER changes it, RENAME changes its name, TRUNCATE removes all rows, and DROP removes the object. Use a disposable database for structural experiments.

Constraints protect data even when a request bypasses the UI. A primary key is unique and non-null. A foreign key maintains a relationship. CHECK validates a condition; NOT NULL rejects missing values; UNIQUE rejects duplicate keys. A default supplies an omitted value but does not validate a supplied one.

## Example

Run the downloadable [project schema](../../../practice/fullstack/schema.sql) once in an empty learning database. Its core tables are:

```sql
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
```

Feature positions begin at zero to match the Java list mapping later. The composite key makes each position unique within a service. The same position can exist for different services.

## In My First App

A duplicate slug would make URLs ambiguous. An orphan feature would refer to a missing service. Cascading deletion deliberately removes that service's features; it should be chosen because those features have no independent meaning.

Use a disposable table to practise changes:

```sql
CREATE TABLE practice_services (title TEXT);
ALTER TABLE practice_services ADD COLUMN published BOOLEAN DEFAULT false;
ALTER TABLE practice_services RENAME COLUMN title TO name;
ALTER TABLE practice_services RENAME TO practice_service_drafts;
DROP TABLE practice_service_drafts;
```

## Practice

Attempt a duplicate slug, a blank title and a feature with a nonexistent service ID. Read each database error. Run independent invalid statements separately so one failed transaction does not hide the next result.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

UNIQUE rejects the duplicate, CHECK rejects the blank title, and the foreign key rejects the orphan. `NOT NULL` alone would accept an empty string. A CHECK expression yielding NULL does not reject a row; use NOT NULL where absence is invalid.

</details>

## Further reading

[PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)

---

[← PostgreSQL fundamentals and website data modelling](fs14-postgresql-and-data-modelling.md) · [Track overview](README.md) · [DML, RETURNING, upserts and transactions →](fs16-dml-and-transactions.md)
