<!-- Generated from tracks/fullstack-spring-boot/fs05-react-typescript-setup.mdx. Edit the MDX source. -->

[Track overview](README.md)

# React with TypeScript and project setup

Classroom recap · 10 min read

## Learn

React components describe UI; TypeScript checks their props and local values. TSX allows JSX inside TypeScript. A component receives props from its parent and returns elements.

For a fresh practice project:

```bash
npm create vite@latest my-first-app -- --template react-ts
cd my-first-app
npm install
npm install react-router-dom lucide-react
npm run dev
```

Use a Node version supported by the generated Vite version, and commit the lockfile. In an existing classroom project, use its installed dependencies and files instead of recreating it.

## Example

Create `src/components/ServiceCard.tsx`:

```tsx
type ServiceCardProps = { title: string; features: string[] };
export default function ServiceCard({ title, features }: ServiceCardProps) {
  return (
    <article>
      <h2>{title}</h2>
      <ul>{features.map(feature => <li key={feature}>{feature}</li>)}</ul>
    </article>
  );
}
```

Render it from `App.tsx` with `title="Web Development"` and `features={["UI", "API"]}`. This example assumes feature names are unique within each service. Use stored feature IDs when duplicates are allowed.

## In My First App

Keep reusable UI in `components`, route screens in `pages`, shared shells in `layouts`, and static content in `data`. Keep `src/main.tsx` as the root mount and router wrapper.

Vite templates commonly separate browser settings in `tsconfig.app.json` and build-tool settings in `tsconfig.node.json`, with references from `tsconfig.json`. Editor file nesting may hide these files visually. Check before replacing configuration.

An optional `@` alias must agree in both TypeScript and Vite. In `compilerOptions`, set `paths` to `{ "@/*": ["./src/*"] }`; in Vite, map `@` to the absolute `src` directory using `fileURLToPath(new URL('./src', import.meta.url))`. Keep existing plugins. Relative imports work without an alias.

## Practice

Add an optional `description` prop and render a paragraph only when it is present. Run `npm run build` to catch type errors.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

Extend the prop type with `description?: string`, destructure it, and add:

```tsx
{description && <p>{description}</p>}
```

A `.tsx` filename alone does not configure routing or styling. Those remain separate application concerns. Passing a number to the string title should fail the type check.

</details>

## Further reading

[React with TypeScript](https://react.dev/learn/typescript) · [Vite setup](https://vite.dev/guide/)

---

[← Type narrowing and generics](fs04-narrowing-and-generics.md) · [Track overview](README.md) · [CSS, Styled Components and Tailwind setup →](fs06-styling-and-tailwind.md)
