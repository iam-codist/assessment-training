<!-- Generated from tracks/fullstack-spring-boot/fs09-routing-and-shared-layouts.mdx. Edit the MDX source. -->

[Track overview](README.md)

# React Router, shared layouts and navigation

Classroom recap · 10 min read

## Learn

A router matches a URL to a component. A shared layout renders the common header and footer once, then uses `Outlet` for the matched child page. `Link` performs client-side navigation; `NavLink` also exposes active state.

## Example

Wrap the app in `BrowserRouter` once in `main.tsx`. Inside `App.tsx`, import the pages and layout, then define:

```tsx
<Routes>
  <Route path="/" element={<MainLayout />}>
    <Route index element={<Home />} />
    <Route path="about" element={<About />} />
    <Route path="services/:slug" element={<ServiceDetails />} />
    <Route path="*" element={<NotFound />} />
  </Route>
</Routes>
```

`Routes` and `Route` come from `react-router-dom`. The page components are your project's own imports. In `MainLayout.tsx`:

```tsx
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
export default function MainLayout() {
  return <div className="flex min-h-dvh flex-col"><Header /><main className="flex-1"><Outlet /></main><Footer /></div>;
}
```

Active navigation uses an expression, not a quoted function string:

```tsx
<NavLink to="/about" className={({ isActive }) => isActive ? "text-neutral-900 font-semibold" : "text-neutral-500"}>About</NavLink>
```

For `/services`, `end` restricts active matching to that exact path instead of its descendants. Root `/` has special matching behaviour in React Router; do not teach that it always highlights every page without `end`.

## In My First App

The public layout contains Home, About and service detail routes. `/admin` has a separate layout. Keep `/admin/login` outside the dashboard shell. JSX comments use `{/* comment */}`; plain `//` within JSX is not the correct comment syntax.

## Practice

Add a Contact page under the public layout. Confirm navigation keeps the shared header and footer and that an unknown path renders NotFound.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

Add `<Route path="contact" element={<Contact />} />` under the layout and `<NavLink to="/contact">Contact</NavLink>` in the header. Without `Outlet`, the child route can match but its page has nowhere to render. A client router also needs hosting fallback support when opening a deep URL directly.

</details>

## Further reading

[React Router declarative routing](https://reactrouter.com/start/declarative/routing) · [NavLink](https://reactrouter.com/api/components/NavLink)

---

[← Positioning, overflow and responsive design](fs08-positioning-and-responsive-design.md) · [Track overview](README.md) · [State, events and the Services dropdown →](fs10-state-and-dropdowns.md)
