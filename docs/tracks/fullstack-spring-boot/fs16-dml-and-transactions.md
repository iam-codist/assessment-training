<!-- Generated from tracks/fullstack-spring-boot/fs16-dml-and-transactions.mdx. Edit the MDX source. -->

[Track overview](README.md)

# DML, RETURNING, upserts and transactions

Classroom recap · 10 min read

## Learn

DML changes rows: INSERT adds, UPDATE changes, DELETE removes. WHERE limits an update or deletion; omitting it affects every row. PostgreSQL RETURNING reports affected values without a separate lookup.

A transaction groups operations. COMMIT keeps them; ROLLBACK cancels them. A failed statement inside a transaction requires rollback, or rollback to an earlier savepoint, before normal work continues.

## Example

After creating the schema, load the [four-service seed](../../../practice/fullstack/seed.sql). Then experiment safely:

```sql
BEGIN;
UPDATE services SET title = 'Web Engineering' WHERE slug = 'web'
RETURNING id, slug, title;
DELETE FROM services WHERE slug = 'mobile' RETURNING slug;
SELECT slug FROM services ORDER BY id;
ROLLBACK;
SELECT slug, title FROM services ORDER BY id;
```

The final query shows the original title and the mobile service again. Identity sequences may still have gaps after rollbacks; never assume IDs are consecutive.

An upsert resolves a unique-key conflict:

```sql
INSERT INTO services (slug, title, description, icon, accent)
VALUES ('web', 'Web Development', 'Modern web applications.', 'Globe', 'orange')
ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title
RETURNING id, slug, title;
```

Only `title` is changed on conflict in this example. An upsert does not magically merge every field or child feature.

## In My First App

The future admin create form maps to POST; an edit to PUT/PATCH; deletion to DELETE. HTTP verbs are API contracts, not SQL statements sent from React. The backend validates and performs database operations.

Insert feature rows using a parent's returned ID or a lookup by its unique slug, instead of assuming the ID is 1. A service deletion also removes its features because of the declared cascade.

## Practice

Inside a transaction, change the cloud title, create a SAVEPOINT, delete the cloud service, then ROLLBACK TO the savepoint. Check the result and finally ROLLBACK the whole transaction.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

```sql
BEGIN;
UPDATE services SET title = 'Cloud Engineering' WHERE slug = 'cloud';
SAVEPOINT before_delete;
DELETE FROM services WHERE slug = 'cloud';
ROLLBACK TO before_delete;
SELECT title FROM services WHERE slug = 'cloud'; -- Cloud Engineering
ROLLBACK;
```

Rollback to the savepoint restores the row but retains the earlier title update. The final rollback also cancels that update.

</details>

---

[← DDL, keys and constraints](fs15-ddl-and-constraints.md) · [Track overview](README.md) · [SELECT, joins, aggregation and subqueries →](fs17-select-joins-and-subqueries.md)
