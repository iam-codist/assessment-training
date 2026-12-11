<!-- Generated from tracks/fullstack-spring-boot/fs01-typescript-fundamentals.mdx. Edit the MDX source. -->

[Track overview](README.md)

# TypeScript: setup, types and nullability

Classroom recap · 10 min read

## Learn

TypeScript adds static type checking to JavaScript. The compiler can catch an incorrect argument before the browser runs your code. It does not validate data arriving from a server at runtime.

The learning loop is **write TypeScript → check types → emit JavaScript → run JavaScript**. You should already know JavaScript variables, functions, arrays and objects.

| Concept | Example | Meaning |
| --- | --- | --- |
| Annotation | `const title: string = "Web Development"` | Explicit type |
| Inference | `const active = true` | Type inferred as boolean |
| Union | `string \| null` | One of two allowed types |
| Optional value | `string \| undefined` | Value may be absent |
| Literal union | `"draft" \| "published"` | A fixed set of values |
| `unknown` | Unchecked API input | Narrow before using |
| `any` | Opt-out from checking | Avoid hiding mistakes |

## Example

For a small standalone exercise, use a new folder:

```bash
npm init -y
npm install --save-dev typescript
mkdir src
```

Create `src/index.ts`:

```ts
const title: string = "Web Development";
let description: string | null = null;
const message = `${title}: ${description ?? "Description coming soon"}`;
console.log(message);
// Web Development: Description coming soon
```

Compile and run:

```bash
npx tsc src/index.ts --strict --target ES2022 --module commonjs --outDir dist
node dist/index.js
```

This command is for the standalone exercise. A Vite React project uses its existing build configuration instead. A type such as `string` disappears from the generated JavaScript.

## In My First App

A service title and slug are strings; its feature names are an array of strings. Optional content needs an explicit fallback before rendering. Do not use a non-null assertion just to silence an error.

## Practice

Create `contactEmail: string | undefined`. Display `Not provided` when it is undefined. Then assign an email and rerun. Intentionally assign a number and observe the compiler error before removing it.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

```ts
let contactEmail: string | undefined;
console.log(contactEmail ?? "Not provided");
contactEmail = "learner@example.com";
console.log(contactEmail);
```

`??` uses the fallback only for null or undefined. Unlike `||`, it preserves an empty string, zero and false. Type checking does not itself make untrusted input safe.

</details>

## Further reading

[TypeScript handbook](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)

---

[Track overview](README.md) · [Arrays, tuples and useful collection operations →](fs02-arrays-and-tuples.md)
