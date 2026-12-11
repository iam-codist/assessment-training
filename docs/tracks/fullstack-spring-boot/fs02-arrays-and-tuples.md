<!-- Generated from tracks/fullstack-spring-boot/fs02-arrays-and-tuples.mdx. Edit the MDX source. -->

[Track overview](README.md)

# Arrays, tuples and useful collection operations

Classroom recap · 10 min read

## Learn

An array holds a sequence of values of the same declared type. A tuple describes the type at each position. Prefer an object when named fields communicate more clearly than positions.

| Operation | Methods | Changes original array? |
| --- | --- | --- |
| Add/remove at the end | `push`, `pop` | Yes |
| Add/remove at the beginning | `unshift`, `shift` | Yes |
| Insert/remove inside | `splice` | Yes |
| Copy part | `slice` | No |
| Transform | `map` | No |
| Select | `filter`, `find` | No |
| Test | `some`, `every`, `includes` | No |
| Summarise | `reduce` | No |
| Sort | `sort` | Yes; copy first when needed |

## Example

Save as `src/arrays.ts` in the standalone TypeScript exercise. Compile as in the first lesson, replacing the filename with `arrays.ts`, then run `node dist/arrays.js`.

```ts
const durations: number[] = [30, 10, 20];
const longer = durations.filter(value => value >= 20);
const doubled = durations.map(value => value * 2);
const total = durations.reduce((sum, value) => sum + value, 0);
const sorted = [...durations].sort((a, b) => a - b);
const found = durations.find(value => value > 25);
const service: readonly [slug: string, title: string] = ["web", "Web Development"];
console.log(longer); // [30, 20]
console.log(doubled); // [60, 20, 40]
console.log(total); // 60
console.log(sorted); // [10, 20, 30]
console.log(durations); // [30, 10, 20], unchanged
console.log(found ?? "No match"); // 30
console.log(service[0]); // web
```

`find` can return undefined. Numeric sorting needs a comparator; the default sorts values as strings. A readonly tuple also prevents accidental `push` calls through that typed reference.

## In My First App

Render service cards with `map`, find a service by slug with `find`, and filter services for a search box. React needs a stable `key`, such as the service ID, for each rendered item. When editing state, create a new array instead of mutating the existing one.

## Practice

Given `const features = ["API", "UI", "Testing"]`, return a new array containing only words with more than two characters. Add `Deployment` to another new array. Confirm `features` is unchanged.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

```ts
const features = ["API", "UI", "Testing"];
const longNames = features.filter(name => name.length > 2);
const expanded = [...features, "Deployment"];
console.log(longNames); // ["API", "Testing"]
console.log(expanded.length); // 4
console.log(features.length); // 3
```

Use `map` for transformation and `filter` for selection. Both return a new array, although nested objects still share their references unless copied too.

</details>

---

[← TypeScript: setup, types and nullability](fs01-typescript-fundamentals.md) · [Track overview](README.md) · [Objects, functions, interfaces and type aliases →](fs03-objects-functions-and-contracts.md)
