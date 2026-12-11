<!-- Generated from tracks/fullstack-spring-boot/fs14-postgresql-and-data-modelling.mdx. Edit the MDX source. -->

[Track overview](README.md)

# PostgreSQL fundamentals and website data modelling

Classroom recap · 10 min read

## Learn

PostgreSQL stores relational data. SQL is the language used to query it. pgAdmin and psql are clients; JDBC connects Java to the database. Hibernate maps objects, and Spring Data JPA provides repository abstractions.

Use a dedicated learning database. Create `my_first_app` through pgAdmin or `CREATE DATABASE my_first_app;`, then open a new connection to it. Database creation is separate from the transactional schema exercises.

## Example

```sql
SELECT version();
SELECT current_database(), current_schema(), current_user;
SELECT schema_name FROM information_schema.schemata;
```

In psql, `\l` lists databases, `\c my_first_app` reconnects, `\dt` lists tables and `\d services` describes a table. These are psql commands, not SQL for pgAdmin's Query Tool. PostgreSQL does not use MySQL's `USE` statement.

## In My First App

| Field | Frontend UI | API / Java | PostgreSQL |
| --- | --- | --- | --- |
| id | number | Integer | INTEGER identity |
| slug/title | string | String | VARCHAR |
| description | string | String | TEXT |
| features | string array | List of String | Related feature rows |
| icon | Lucide component | String identifier | VARCHAR |
| accent | CSS class string | Semantic token | VARCHAR |

This teaching schema uses INTEGER IDs, which fit safely in JavaScript numbers. If you later use BIGINT/Java Long, encode IDs as strings when they may exceed JavaScript's safe integer range. Decimal money values likewise need an explicit precision strategy.

A service has many features. Store those in `service_features`, linked to `services`, so each feature has an order and belongs to a valid parent. Store an icon name, not a React function. Translate an accent token into approved classes in the frontend.

## Practice

Explain the difference between a database, schema, table, row and column. Confirm the Query Tool is connected to `my_first_app` before proceeding.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

A database contains schemas; a schema groups tables and other objects. A table has columns and rows. `current_database()` identifies the current connection; changing an editor tab's label does not switch the database.

PostgreSQL supports many standard and advanced SQL features, but no database implements every SQL dialect identically.

</details>

## Further reading

[PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html)

---

[← Admin layout, sidebar and dashboard components](fs13-admin-layout-and-components.md) · [Track overview](README.md) · [DDL, keys and constraints →](fs15-ddl-and-constraints.md)
