<!-- Generated from tracks/fullstack-spring-boot/fs20-spring-boot-rest.mdx. Edit the MDX source. -->

[Track overview](README.md)

# Java, Spring Boot and the first REST API

Guided extension · 10 min read

## Learn

Before this module, practise Java classes, constructors, interfaces, collections, exceptions and records. A Spring controller handles HTTP requests; a service holds application logic; a repository accesses stored data. Constructor injection declares dependencies explicitly.

Use [Spring Initializr](https://start.spring.io/) to generate Maven + Java with a stable Spring Boot release and a supported JDK, such as Java 21 where offered. Select Spring Web first. Keep the generated dependency versions and Maven wrapper; do not mix arbitrary framework versions.

## Example

Generate with package `com.iamcodist.myfirstapp`. Keep the generated application class in that root package. Add `HealthController.java` in the same package:

```java
package com.iamcodist.myfirstapp;

import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {
    @GetMapping("/api/health")
    public Map<String, String> health() {
        return Map.of("status", "UP");
    }
}
```

Run from the backend project folder:

```bash
./mvnw spring-boot:run
curl -i http://localhost:8080/api/health
```

On Windows, use `mvnw.cmd spring-boot:run`. Expect HTTP 200 and `{"status":"UP"}`. This proves the HTTP handler works, not that a database or authentication system works.

## In My First App

The frontend runs on Vite's port, commonly 5173; the backend uses 8080 unless configured otherwise. The browser receives JSON and renders it. It never connects directly to PostgreSQL.

| Request | Intended result |
| --- | --- |
| GET /api/services | List public services |
| GET /api/services/web | One service, or 404 |
| POST /api/admin/services | Create, authorized admin only |
| `PUT /api/admin/services/{id}` | Replace editable data, authorized admin only |
| `DELETE /api/admin/services/{id}` | Delete, authorized admin only |

The next lesson implements public reads. Admin writes are a later security exercise, not an endpoint to expose without authorization.

## Practice

Change the health response to include `application: my-first-app`. Request an unknown endpoint and compare its status with a successful request. Explain the difference between JSON and a Java object.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

Return `Map.of("status", "UP", "application", "my-first-app")`. Spring's response conversion serializes the Java value as JSON. A 404 means the resource or route was not found; it is different from a connection refused error when no server is listening.

</details>

## Further reading

[Spring REST service guide](https://spring.io/guides/gs/rest-service/)

---

[← CTEs, windows, indexes and transaction reasoning](fs19-advanced-sql.md) · [Track overview](README.md) · [Spring Data JPA, PostgreSQL and service reads →](fs21-jpa-and-postgresql.md)
