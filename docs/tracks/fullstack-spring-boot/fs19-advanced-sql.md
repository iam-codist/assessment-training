<!-- Generated from tracks/fullstack-spring-boot/fs19-advanced-sql.mdx. Edit the MDX source. -->

[Track overview](README.md)

# CTEs, windows, indexes and transaction reasoning

Guided extension · 10 min read

## Learn

A CTE names a query result inside a statement. A window function calculates across related rows while retaining individual rows. GROUP BY instead collapses rows into groups. RANK leaves gaps after ties; DENSE_RANK does not; ROW_NUMBER assigns a distinct position with a deterministic ordering when you supply a tie-breaker.

## Example

```sql
WITH counts AS (
  SELECT s.id, s.slug, COUNT(f.position) AS feature_count
  FROM services s LEFT JOIN service_features f ON f.service_id = s.id
  GROUP BY s.id, s.slug
)
SELECT slug, feature_count,
       DENSE_RANK() OVER (ORDER BY feature_count DESC) AS feature_rank
FROM counts
ORDER BY feature_rank, slug;
```

The three four-feature services share rank 1; ai-automation has rank 2. The outer ORDER BY determines display order separately from the window calculation.

## In My First App

A unique slug constraint already creates an index supporting a slug lookup. Do not add a duplicate index. An index can speed reads but consumes storage and adds write work. `EXPLAIN SELECT * FROM services WHERE slug = 'web';` shows the planned access path; a tiny table may correctly use a sequential scan.

A view stores a query definition; a materialized view stores results that need refreshing. Normalization avoids repeating facts; denormalization is a deliberate tradeoff with a maintenance cost. ACID means atomicity, consistency, isolation and durability; isolation levels determine which concurrent effects can be observed.

## Practice

Replace DENSE_RANK with RANK and predict the last rank. Then try ROW_NUMBER with `ORDER BY feature_count DESC, slug` inside OVER. Explain why the slug tie-breaker matters.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

RANK produces 1, 1, 1, 4. DENSE_RANK produces 1, 1, 1, 2. ROW_NUMBER produces 1 through 4; adding slug resolves ties predictably. The window ORDER BY does not alone guarantee final result ordering.

</details>

## Further reading

[Window functions](https://www.postgresql.org/docs/current/tutorial-window.html) · [Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)

---

[← SQL commands and concepts: quick reference](fs18-sql-command-reference.md) · [Track overview](README.md) · [Java, Spring Boot and the first REST API →](fs20-spring-boot-rest.md)
