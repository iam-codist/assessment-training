<!-- Generated from tracks/fullstack-spring-boot/fs22-react-api-integration.mdx. Edit the MDX source. -->

[Track overview](README.md)

# Connect React to the Spring Boot API

Guided extension · 15 min read

## Learn

A fetch has several outcomes: loading, success with data, success with an empty list, and failure. A 404 or 500 response does not reject fetch automatically; check `response.ok`. Cancel obsolete requests when a component unmounts.

For local development, add `server: { proxy: { '/api': 'http://localhost:8080' } }` to the existing Vite configuration, keeping its plugins. Requests to `/api` then go through Vite. This proxy is for development, not a production deployment configuration.

## Example

Define the API contract and a runtime guard in `src/api/services.ts`:

```ts
export interface ServiceDto {
  id: number; slug: string; title: string; description: string;
  features: string[]; icon: string; accent: string;
}
export function isService(value: unknown): value is ServiceDto {
  if (typeof value !== "object" || value === null) return false;
  const s = value as Record<string, unknown>;
  return typeof s.id === "number" && Number.isSafeInteger(s.id)
    && [s.slug, s.title, s.description, s.icon, s.accent].every(v => typeof v === "string")
    && Array.isArray(s.features) && s.features.every(v => typeof v === "string");
}
export async function fetchServices(signal: AbortSignal): Promise<ServiceDto[]> {
  const response = await fetch("/api/services", { signal });
  if (!response.ok) throw new Error(`Could not load services (${response.status})`);
  const data: unknown = await response.json();
  if (!Array.isArray(data) || !data.every(isService)) throw new Error("Unexpected service response");
  return data;
}
```

In a listing component:

```tsx
import { useEffect, useState } from "react";
import { fetchServices, type ServiceDto } from "../api/services";
export default function ServiceList() {
  const [services, setServices] = useState<ServiceDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    fetchServices(controller.signal)
      .then(data => { if (!controller.signal.aborted) setServices(data); })
      .catch(reason => { if (!controller.signal.aborted) setError(reason instanceof Error ? reason.message : "Could not load services"); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, []);
  if (loading) return <p role="status">Loading services…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (!services.length) return <p>No services are available yet.</p>;
  return <ul>{services.map(service => <li key={service.id}>{service.title}</li>)}</ul>;
}
```

## In My First App

Replace one component's static import first and inspect the Network response. Keep the existing UI model by adapting icon names and accent tokens:

```ts
import { Bot, Cloud, Globe, Smartphone, type LucideIcon } from "lucide-react";
const icons: Record<string, LucideIcon> = { Bot, Cloud, Globe, Smartphone };
const accents: Record<string, string> = {
  orange: "bg-orange-200 text-neutral-900", lime: "bg-lime-200 text-neutral-900",
  sky: "bg-sky-200 text-neutral-900", amber: "bg-amber-200 text-neutral-900"
};
// After validation: const view = { ...dto, icon: icons[dto.icon] ?? Globe,
//   accent: accents[dto.accent] ?? "bg-neutral-100 text-neutral-900" };
```

For a detail request, use `encodeURIComponent(slug)` and treat 404 as a missing service. A request failure is different from an empty list. Never store a database password in a `VITE_*` variable; those values can be exposed in the browser bundle.

## Practice

Test a normal response, an empty array, an invalid response shape and a stopped backend. Confirm every state produces a useful message and no console crash.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

A TypeScript interface does not validate JSON. The guard checks the shape before rendering. The icon map converts a serializable string to a component; the accent map keeps Tailwind class names visible to its build scanner.

</details>

## Further reading

[React effects and fetching](https://react.dev/reference/react/useEffect) · [Vite server proxy](https://vite.dev/config/server-options.html#server-proxy)

---

[← Spring Data JPA, PostgreSQL and service reads](fs21-jpa-and-postgresql.md) · [Track overview](README.md) · [Shared state and Redux Toolkit →](fs23-shared-state-and-redux.md)
