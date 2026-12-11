<!-- Generated from tracks/fullstack-spring-boot/fs11-service-slugs-and-details.mdx. Edit the MDX source. -->

[Track overview](README.md)

# Service data, slugs and dynamic detail pages

Classroom recap · 10 min read

## Learn

A slug is a readable URL identifier. `/services/web` and `/services/mobile` can both use one component. The slug identifies a record; it is not the record's display title. Changing a title need not break an existing URL.

## Example

In `ServiceDetails.tsx`:

```tsx
import { Link, useParams } from "react-router-dom";
import { services } from "../data/services";
export default function ServiceDetails() {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find(item => item.slug === slug);
  if (!service) return <section><h1>Service not found</h1><Link to="/">Back home</Link></section>;
  const Icon = service.icon;
  return <article>
    <Icon size={32} aria-hidden="true" />
    <h1>{service.title}</h1>
    <p>{service.description}</p>
    <ul>{service.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
  </article>;
}
```

The current service slugs are `web`, `mobile`, `cloud` and `ai-automation`. Keep these existing URLs when introducing a backend.

## In My First App

Both the header and service cards should build links from `service.slug`:

```tsx
{services.map(service => <Link key={service.id} to={`/services/${service.slug}`}>{service.title}</Link>)}
```

Validate slug format and uniqueness when content is stored in PostgreSQL. A slug is not a password or access control mechanism. A renamed slug may need a redirect if people already share its URL.

## Practice

Open `/services/web`, then `/services/does-not-exist`. Add a new local service and confirm it appears in navigation without adding another route component.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

`useParams` reads the dynamic segment. `find` returns undefined when no item matches, so the guard must precede reading `service.title`. Do not use an array index as the permanent identity of a service.

</details>

---

[← State, events and the Services dropdown](fs10-state-and-dropdowns.md) · [Track overview](README.md) · [Typed admin forms and validation →](fs12-admin-forms.md)
