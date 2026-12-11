<!-- Generated from tracks/fullstack-spring-boot/fs03-objects-functions-and-contracts.mdx. Edit the MDX source. -->

[Track overview](README.md)

# Objects, functions, interfaces and type aliases

Classroom recap · 10 min read

## Learn

An interface names an object shape. A type alias can name an object, union or other type expression. Both can describe component props. Types provide a contract; they do not create data.

Functions should make required arguments, optional arguments and return types clear. A default value supplies an argument when it is omitted or undefined.

## Example

```ts
interface ServiceSummary {
  readonly id: number;
  slug: string;
  title: string;
  description?: string;
}
type PublicationState = "draft" | "published";

function serviceLink(service: ServiceSummary, prefix = "/services"): string {
  return `${prefix}/${service.slug}`;
}
const service: ServiceSummary = { id: 1, slug: "web", title: "Web Development" };
console.log(serviceLink(service)); // /services/web
console.log(service.description ?? "No description yet");
```

`readonly` prevents assignments through that reference at compile time; it is not a runtime freeze. An optional property may be undefined. Use `import type` for imports used only by TypeScript when the project's module settings require it.

## In My First App

The current UI contract has seven fields:

```ts
import type { LucideIcon } from "lucide-react";
export interface Service {
  id: number;
  slug: string;
  title: string;
  description: string;
  features: string[];
  icon: LucideIcon;
  accent: string;
}
```

`icon` is a React component in local data. An API must send an icon name instead; the integration lesson introduces a separate DTO rather than pretending a component is JSON.

## Practice

Write a function that accepts `{ title: string; features: string[] }` and returns `Web Development: 2 features`. Create a `"web" | "mobile" | "cloud"` union and see what happens when you assign `"desktop"`.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

```ts
function describe(service: { title: string; features: string[] }): string {
  return `${service.title}: ${service.features.length} features`;
}
console.log(describe({ title: "Web Development", features: ["UI", "API"] }));
```

A literal union catches unsupported values. Use a plain string for content slugs when administrators may add new services; a fixed union would need a code change for each new slug.

</details>

---

[← Arrays, tuples and useful collection operations](fs02-arrays-and-tuples.md) · [Track overview](README.md) · [Type narrowing and generics →](fs04-narrowing-and-generics.md)
