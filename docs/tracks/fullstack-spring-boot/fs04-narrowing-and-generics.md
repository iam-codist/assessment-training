<!-- Generated from tracks/fullstack-spring-boot/fs04-narrowing-and-generics.mdx. Edit the MDX source. -->

[Track overview](README.md)

# Type narrowing and generics

Classroom recap · 10 min read

## Learn

Narrowing refines a broad type after a runtime check. A generic preserves a relationship between input and output types. It is useful when the same operation works across several types; it is not a reason to make every function abstract.

## Example

```ts
function displayValue(value: string | number): string {
  return typeof value === "string" ? value.trim() : value.toFixed(0);
}
function first<T>(values: readonly T[]): T | undefined {
  return values[0];
}
const name = first(["Web", "Mobile"]); // string | undefined
const id = first([1, 2]); // number | undefined
console.log(displayValue("  Web  ")); // Web
console.log(name?.toUpperCase()); // WEB
console.log(id); // 1
```

Returning `T | undefined` describes an empty array honestly. Do not use an assertion to claim a value always exists.

A discriminated union makes UI states explicit:

```ts
type LoadState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };
function describeState(state: LoadState<string[]>): string {
  if (state.status === "success") return `${state.data.length} services`;
  if (state.status === "error") return state.message;
  return "Loading…";
}
```

## In My First App

Use a loading state while fetching services. Read `data` only after a successful response. An API response begins as untrusted runtime data even if the server is written in Java. `as Service[]` does not check its structure.

## Practice

What should `first([])` return? Write a function that receives unknown input and returns it only if it is a string; otherwise return `Invalid title`.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

```ts
function readTitle(value: unknown): string {
  return typeof value === "string" ? value : "Invalid title";
}
```

`first([])` returns undefined. `unknown` forces checks before use, whereas `any` lets unchecked operations through. In application code, validate whole response objects with explicit guards or a schema validator.

</details>

## Further reading

[TypeScript narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) · [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)

---

[← Objects, functions, interfaces and type aliases](fs03-objects-functions-and-contracts.md) · [Track overview](README.md) · [React with TypeScript and project setup →](fs05-react-typescript-setup.md)
