<!-- Generated from tracks/fullstack-spring-boot/fs13-admin-layout-and-components.mdx. Edit the MDX source. -->

[Track overview](README.md)

# Admin layout, sidebar and dashboard components

Classroom recap · 10 min read

## Learn

A layout defines persistent structure. An admin shell often keeps navigation and the header visible while its content area scrolls. Flex children need permission to shrink before overflow behaves as intended.

## Example

```tsx
import { Outlet } from "react-router-dom";
import Sidebar from "../components/admin/Sidebar";
import AdminHeader from "../components/admin/AdminHeader";
export default function AdminLayout() {
  return <div className="flex h-dvh overflow-hidden bg-[#FAF8F6]">
    <Sidebar />
    <div className="flex min-w-0 flex-1 flex-col">
      <AdminHeader />
      <main className="min-h-0 flex-1 overflow-y-auto p-6"><Outlet /></main>
    </div>
  </div>;
}
```

Keep the header `shrink-0`. On mobile, provide a real button to open and close the sidebar, manage focus, and close it after navigation. Do not simply hide the only navigation.

A reusable stat component:

```tsx
type StatCardProps = { label: string; value: string | number; hint: string };
export function StatCard({ label, value, hint }: StatCardProps) {
  return <article className="rounded-xl border border-neutral-200 bg-white p-5">
    <h2 className="text-sm text-neutral-600">{label}</h2>
    <p className="mt-2 text-3xl font-semibold">{value}</p>
    <p className="mt-2 text-sm text-neutral-600">{hint}</p>
  </article>;
}
```

## In My First App

The project already separates `adminNavigation`, `adminDashboard`, Sidebar, AdminHeader and StatCard. Keep content in those data files and rendering in components. Static dashboard counts are demonstration data until a backend computes them.

Use `end` on the `/admin` overview NavLink so it does not stay selected on every admin child route. Each sidebar destination must have a matching route before being offered to students.

## Practice

Add enough dashboard content to require scrolling. Confirm the header and sidebar stay in place, the content scrolls, and the page has no horizontal overflow at mobile width.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

`h-dvh` bounds the shell; `min-h-0` lets the content flex child shrink; `overflow-y-auto` gives that child its scrollbar. Removing `min-h-0` can let its content force the entire shell taller than the viewport.

</details>

---

[← Typed admin forms and validation](fs12-admin-forms.md) · [Track overview](README.md) · [PostgreSQL fundamentals and website data modelling →](fs14-postgresql-and-data-modelling.md)
