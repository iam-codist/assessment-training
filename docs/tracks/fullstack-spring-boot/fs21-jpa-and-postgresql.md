<!-- Generated from tracks/fullstack-spring-boot/fs21-jpa-and-postgresql.mdx. Edit the MDX source. -->

[Track overview](README.md)

# Spring Data JPA, PostgreSQL and service reads

Guided extension · 18 min read

## Learn

JPA maps entities to relational tables. Spring Data creates repository implementations. A DTO defines the public API response separately from persistence. Access lazy collections within a transaction, then return a detached DTO.

Add Spring Data JPA and the PostgreSQL Driver using Initializr's dependency definitions. Apply the earlier schema and seed to a dedicated learning database. In `application.properties`:

```properties
spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.open-in-view=false
```

Set these environment variables in your IDE run configuration; `DB_URL` has the form `jdbc:postgresql://localhost:5432/my_first_app`. Keep credentials out of Git. `validate` checks the schema; it does not create it. A `.env` file is not automatically loaded by every Spring Boot setup.

## Example

All files below use package `com.iamcodist.myfirstapp`; save each public type in its named Java file.

```java
package com.iamcodist.myfirstapp;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "services")
public class ServiceEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String slug;
    private String title;
    @Column(columnDefinition = "text")
    private String description;
    private String icon;
    private String accent;
    @ElementCollection
    @CollectionTable(name = "service_features", joinColumns = @JoinColumn(name = "service_id"))
    @OrderColumn(name = "position")
    @Column(name = "feature", columnDefinition = "text")
    private List<String> features = new ArrayList<>();
    protected ServiceEntity() {}
    public ServiceDto toDto() {
        return new ServiceDto(id, slug, title, description, List.copyOf(features), icon, accent);
    }
}
```

```java
package com.iamcodist.myfirstapp;
import java.util.List;
public record ServiceDto(Integer id, String slug, String title, String description,
                         List<String> features, String icon, String accent) {}
```

```java
package com.iamcodist.myfirstapp;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
public interface ServiceRepository extends JpaRepository<ServiceEntity, Integer> {
    Optional<ServiceEntity> findBySlug(String slug);
}
```

```java
package com.iamcodist.myfirstapp;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

@Service
@Transactional(readOnly = true)
public class ServiceCatalog {
    private final ServiceRepository repository;
    public ServiceCatalog(ServiceRepository repository) { this.repository = repository; }
    public List<ServiceDto> list() {
        return repository.findAll(Sort.by("id")).stream().map(ServiceEntity::toDto).toList();
    }
    public ServiceDto bySlug(String slug) {
        return repository.findBySlug(slug).map(ServiceEntity::toDto)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Service not found"));
    }
}
```

```java
package com.iamcodist.myfirstapp;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/services")
public class ServiceController {
    private final ServiceCatalog catalog;
    public ServiceController(ServiceCatalog catalog) { this.catalog = catalog; }
    @GetMapping public List<ServiceDto> list() { return catalog.list(); }
    @GetMapping("/{slug}") public ServiceDto detail(@PathVariable("slug") String slug) {
        return catalog.bySlug(slug);
    }
}
```

## In My First App

Run the backend and request `/api/services`, `/api/services/web` and an unknown slug. Verify four rows, correctly ordered feature lists and a 404 respectively. This is a small read-only teaching implementation. The collection mapping can issue additional queries per service; inspect query counts and use appropriate fetching/pagination before scaling it.

## Practice

Change a service title through SQL, then request the endpoint again. Stop PostgreSQL and observe the error. Explain why a successful `/api/health` response alone cannot verify stored data.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

The service response should reflect the committed database update. The DTO copies features while the transaction is active. Returning entities directly can expose internal fields and cause lazy loading problems after the transaction closes. Use migrations for later schema changes rather than switching production to `ddl-auto=update`.

</details>

## Further reading

[Spring Boot SQL databases](https://docs.spring.io/spring-boot/reference/data/sql.html) · [Spring Data JPA](https://docs.spring.io/spring-data/jpa/reference/)

---

[← Java, Spring Boot and the first REST API](fs20-spring-boot-rest.md) · [Track overview](README.md) · [Connect React to the Spring Boot API →](fs22-react-api-integration.md)
