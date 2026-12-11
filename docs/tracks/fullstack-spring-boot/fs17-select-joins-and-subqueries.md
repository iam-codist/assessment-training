<!-- Generated from tracks/fullstack-spring-boot/fs17-select-joins-and-subqueries.mdx. Edit the MDX source. -->

[Track overview](README.md)

# SELECT, joins, aggregation and subqueries

Guided extension · 10 min read

## Learn

SELECT retrieves data. WHERE filters rows before grouping. GROUP BY forms groups; HAVING filters groups. ORDER BY defines output order. LIMIT without deterministic ordering does not define which rows you will receive.

A join combines matching rows. INNER keeps matches; LEFT also keeps unmatched left rows; RIGHT is the reverse; FULL keeps unmatched rows from both sides; CROSS forms all pairs. A self join joins a table to itself using aliases. Explicit join conditions are clearer than NATURAL JOIN when schemas evolve.

## Example

Use the [seed dataset](../../../practice/fullstack/seed.sql): four services, with feature counts 4, 4, 4 and 3.

```sql
SELECT s.slug, COUNT(f.position) AS feature_count
FROM services s
LEFT JOIN service_features f ON f.service_id = s.id
GROUP BY s.id, s.slug
ORDER BY s.id;
```

Expected: `web 4`, `mobile 4`, `cloud 4`, `ai-automation 3`. COUNT of the child column gives zero for an unmatched service; COUNT(*) would count its preserved join row as one.

```sql
SELECT s.slug
FROM services s
WHERE EXISTS (
  SELECT 1 FROM service_features f
  WHERE f.service_id = s.id AND f.feature ILIKE '%API%'
)
ORDER BY s.slug;
```

Expected: `web`. EXISTS asks whether a match exists; it avoids duplicating a parent when several children match.

## In My First App

Use ILIKE for case-insensitive title search. Use parameters in application queries rather than concatenating input. For paging, order by a stable column with a unique tie-breaker. A predicate on a right-side column in WHERE can remove the unmatched rows of a LEFT JOIN; put it in ON when they must be preserved.

## Practice

List services with at least four features. Then temporarily add a service with no features and confirm the LEFT JOIN count returns zero for it.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

Add `HAVING COUNT(f.position) >= 4` between GROUP BY and ORDER BY. It returns web, mobile and cloud. For a featureless service, the joined child columns are null; COUNT(column) ignores those nulls.

</details>

## Further reading

[PostgreSQL table expressions](https://www.postgresql.org/docs/current/queries-table-expressions.html)

---

[← DML, RETURNING, upserts and transactions](fs16-dml-and-transactions.md) · [Track overview](README.md) · [SQL commands and concepts: quick reference →](fs18-sql-command-reference.md)
