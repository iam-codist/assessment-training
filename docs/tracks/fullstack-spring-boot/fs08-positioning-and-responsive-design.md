<!-- Generated from tracks/fullstack-spring-boot/fs08-positioning-and-responsive-design.mdx. Edit the MDX source. -->

[Track overview](README.md)

# Positioning, overflow and responsive design

Classroom recap · 10 min read

## Learn

`relative` stays in normal flow and can anchor an absolutely positioned child. `absolute` leaves normal flow and positions against a containing block. `fixed` typically anchors to the viewport. `sticky` stays in flow but sticks within its scroll container after crossing an offset.

A larger z-index does not escape an ancestor's stacking context or an ancestor that clips overflow. Inspect the parent before adding huge z-index values.

## Example

```tsx
<div className="relative inline-block">
  <button type="button" className="rounded-lg border px-4 py-2">Services</button>
  <div className="absolute left-0 top-full z-20 w-64 rounded-lg border bg-white p-4 shadow-lg">
    Dropdown content
  </div>
</div>
```

This is a placement demonstration, not a complete interactive dropdown. The state lesson adds opening and closing behaviour.

| Area | Prepare and practise |
| --- | --- |
| Display | `block`, `inline`, `inline-block`, `hidden` |
| Position | `relative`, `absolute`, `fixed`, `sticky`, `top-*`, `inset-*` |
| Overflow | `overflow-hidden`, `overflow-auto`, `overflow-x-auto` |
| Typography | Font size, weight, line height, tracking, alignment |
| Visual styling | Colour, background, border, radius, shadow |
| Media | Aspect ratio, `object-cover`, responsive images, alt text |
| Interaction | `hover:`, `focus-visible:`, `disabled:` |
| Motion | Transition property/duration; `motion-reduce:transition-none` |

## In My First App

A dropdown placed below the header must remain reachable by mouse, touch and keyboard. A margin gap can close a hover-only menu before the cursor reaches it. Prefer a click-controlled disclosure; if hover is added, keep the trigger and panel in one continuous hover region.

For a responsive public layout, test at narrow mobile width and with long text. A clipped admin content pane should scroll internally; the public page should normally scroll as a document.

## Practice

Put an oversized table in an `overflow-x-auto` wrapper. Check that only the table scrolls horizontally. Add a visible focus style to a button and test with Tab.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

A scroll wrapper confines the table's width while preserving access to all columns. `overflow-hidden` would clip content without providing a scrollbar. A `z-50` dropdown still cannot draw outside a clipping ancestor.

</details>

---

[← Sizing, spacing, Flexbox and Grid](fs07-sizing-flex-and-grid.md) · [Track overview](README.md) · [React Router, shared layouts and navigation →](fs09-routing-and-shared-layouts.md)
