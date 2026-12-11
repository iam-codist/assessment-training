<!-- Generated from tracks/fullstack-spring-boot/fs18-sql-command-reference.mdx. Edit the MDX source. -->

[Track overview](README.md)

# SQL commands and concepts: quick reference

Classroom recap · 10 min read

## Learn

These are learning categories, not a claim that every item is a standalone command. Some items are clauses, expressions, functions or design concepts. PostgreSQL syntax differs from other databases.

| Category | Terms | Purpose |
| --- | --- | --- |
| DDL | CREATE, ALTER, RENAME, TRUNCATE, DROP | Define and change objects; RENAME is used through ALTER |
| Constraints and keys | PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK, DEFAULT, IDENTITY, composite key | Preserve valid data and relationships |
| DML | INSERT, UPDATE, DELETE, MERGE | Change rows; MERGE conditionally applies actions |
| PostgreSQL writes | ON CONFLICT, RETURNING | Upsert on a unique conflict; report affected values |
| Retrieval | SELECT, DISTINCT, WHERE, ORDER BY, GROUP BY, HAVING, LIMIT, OFFSET, AS | Select, filter, group, order and name results |
| Predicates | AND, OR, NOT, IN, BETWEEN, LIKE, ILIKE, IS NULL, IS NOT NULL, EXISTS | Express conditions; BETWEEN includes both endpoints |
| Aggregates | COUNT, SUM, AVG, MIN, MAX, STRING_AGG, ARRAY_AGG | Summarise groups; specify order inside ordered aggregates |
| Joins | INNER, LEFT, RIGHT, FULL, CROSS, self join, NATURAL | Combine related rows; self join is a pattern |
| Subqueries | Scalar, multirow, correlated, nested | Use a query inside another query |
| Set operations | UNION, UNION ALL, INTERSECT, EXCEPT | Combine compatible results; ALL retains duplicates |
| Access control | GRANT, REVOKE | Assign or remove privileges |
| Transactions | BEGIN, COMMIT, ROLLBACK, SAVEPOINT, ROLLBACK TO, RELEASE | Group changes and manage recovery points |
| Named queries | VIEW, MATERIALIZED VIEW, CTE, recursive CTE | Reuse query definitions or intermediate results |
| Expressions | CASE, COALESCE, NULLIF, CAST | Conditional values, fallbacks, null conversion and type conversion |
| Window functions | ROW_NUMBER, RANK, DENSE_RANK, PARTITION BY | Compute across related rows without collapsing them |
| Performance | INDEX, EXPLAIN, EXPLAIN ANALYZE | Access paths and execution plans |
| Database programming | FUNCTION, PROCEDURE, TRIGGER | Reusable server logic and event-driven operations |
| Design | Relationships, normalization, denormalization, ACID | Model data and reason about transactional behaviour |

## Example

```sql
SELECT slug,
       COALESCE(NULLIF(description, ''), 'Description coming soon') AS summary
FROM services
WHERE title ILIKE '%development%'
ORDER BY slug;
```

This combines retrieval, a predicate, an alias and expressions. NULLIF converts an empty description to null; COALESCE supplies the fallback.

## In My First App

Start with schema, constraints, CRUD and SELECT. Learn joins and transactions before creating repository methods. Study indexes from observed query patterns, not by indexing every column. EXPLAIN ANALYZE actually runs a statement, including writes.

## Practice

Explain DELETE versus TRUNCATE versus DROP. Which leaves the table definition? Which can target rows with WHERE? Which removes the object itself?

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

DELETE can select rows with WHERE. TRUNCATE removes all rows while retaining the table. DROP removes the table object. PostgreSQL supports transactional rollback for these table operations, but locks, triggers, identity handling and foreign-key restrictions differ. Practise in a disposable database, not on valuable data.

</details>

## Further reading

[PostgreSQL SQL commands](https://www.postgresql.org/docs/current/sql-commands.html)

---

[← SELECT, joins, aggregation and subqueries](fs17-select-joins-and-subqueries.md) · [Track overview](README.md) · [CTEs, windows, indexes and transaction reasoning →](fs19-advanced-sql.md)
