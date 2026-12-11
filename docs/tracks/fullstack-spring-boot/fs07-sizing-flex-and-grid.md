<!-- Generated from tracks/fullstack-spring-boot/fs07-sizing-flex-and-grid.mdx. Edit the MDX source. -->

[Track overview](README.md)

# Sizing, spacing, Flexbox and Grid

Classroom recap · 10 min read

## Learn

The box model contains content, padding, border and margin. Padding is inside the border; margin is outside. `gap` separates children in flex or grid containers.

| Goal | Utilities | Important distinction |
| --- | --- | --- |
| Fill parent width | `w-full` | Parent width, not viewport width |
| Limit readable width | `max-w-7xl mx-auto` | Maximum width plus centring |
| Minimum viewport height | `min-h-dvh` | Content can grow taller |
| Fixed viewport height | `h-dvh` | Needs a deliberate overflow strategy |
| Side-by-side alignment | `flex items-center justify-between` | One-dimensional layout |
| Card layout | `grid grid-cols-1 md:grid-cols-2` | Two-dimensional layout |
| Allow a flex child to shrink | `min-w-0` or `min-h-0` | Avoid content forcing overflow |

A width such as `w-64` uses the theme's spacing scale. A value like `w-[320px]` is an explicit arbitrary width. Prefer a responsive width over a fixed width for page containers.

## Example

```tsx
export default function LayoutDemo() {
  return (
    <main className="min-h-dvh bg-slate-100 p-6">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-bold">Our services</h1>
          <button type="button" className="rounded-lg border px-4 py-2">Contact</button>
        </header>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {["Web", "Mobile"].map(title => <article key={title} className="rounded-xl bg-white p-6"><h2 className="text-xl font-semibold">{title}</h2><p className="mt-2">Responsive service card.</p></article>)}
        </div>
      </div>
    </main>
  );
}
```

## In My First App

Use Flexbox for the logo and navigation row. Use Grid for service cards. Use a centred maximum-width container for public sections. Avoid forcing every section to a fixed height; translated or longer content needs room.

## Practice

Change the card grid to one column on small screens, two at medium width and four at large width. Add a long title and check that it wraps instead of widening the page.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

Use `grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4`. The unprefixed class is the base style. Breakpoint prefixes apply from that breakpoint upward. `max-w-*` limits growth; it does not centre a container by itself.

</details>

---

[← CSS, Styled Components and Tailwind setup](fs06-styling-and-tailwind.md) · [Track overview](README.md) · [Positioning, overflow and responsive design →](fs08-positioning-and-responsive-design.md)
