<!-- Generated from tracks/fullstack-spring-boot/fs06-styling-and-tailwind.mdx. Edit the MDX source. -->

[Track overview](README.md)

# CSS, Styled Components and Tailwind setup

Classroom recap · 10 min read

## Learn

CSS styles elements through selectors. CSS Modules scope class names. Styled Components creates styled React components. Tailwind supplies utility classes. These are different approaches, and Tailwind does not need `import styled`.

For this project, use Tailwind utilities and small reusable React components. Styled Components remains a comparison from the earlier lessons, not a required dependency.

## Example

For Tailwind 4 with Vite:

```bash
npm install tailwindcss @tailwindcss/vite
```

Keep the React plugin in `vite.config.ts`:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({ plugins: [react(), tailwindcss()] });
```

In `src/index.css`:

```css
@import "tailwindcss";
```

Ensure `main.tsx` imports that CSS. Do not combine this setup with Tailwind 3's configuration steps.

```tsx
export default function PrimaryButton() {
  return <button type="button" className="rounded-xl bg-neutral-900 px-5 py-3 font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2">Explore services</button>;
}
```

For comparison, Styled Components uses a tagged template and props such as `$marks` for styling. The width formula `Math.min(100, Math.max(0, marks))` clamps a value to 0–100; it does not validate whether the input was meaningful. Transient `$` props avoid forwarding styling-only props to the DOM.

## In My First App

The current design uses a warm background (`#FAF8F6`), neutral text, rounded corners and service-specific accents. Reuse those choices. Remove conflicting Vite demo styles only after checking what they affect.

Tailwind scans source text for complete class names. Prefer an explicit map of permitted accent classes; interpolating `bg-${color}-200` may not produce the CSS you expect.

## Practice

Create a secondary button using a border and transparent background. Keep padding, focus visibility and text size consistent with the primary button.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

Use `rounded-xl border border-neutral-300 px-5 py-3 text-neutral-900 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2`. No Styled Components import is needed. A shared component avoids repeating the base classes everywhere.

</details>

## Further reading

[Tailwind with Vite](https://tailwindcss.com/docs/installation/using-vite) · [Styled Components basics](https://styled-components.com/docs/basics)

---

[← React with TypeScript and project setup](fs05-react-typescript-setup.md) · [Track overview](README.md) · [Sizing, spacing, Flexbox and Grid →](fs07-sizing-flex-and-grid.md)
