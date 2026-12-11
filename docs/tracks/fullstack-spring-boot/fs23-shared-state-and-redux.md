<!-- Generated from tracks/fullstack-spring-boot/fs23-shared-state-and-redux.mdx. Edit the MDX source. -->

[Track overview](README.md)

# Shared state and Redux Toolkit

Guided extension · 10 min read

## Learn

Keep a dropdown's open state in its component. Lift state to a common parent when siblings share it. Context can distribute a value through a tree. Redux Toolkit is useful when shared transitions and debugging justify a store. Server cache and UI state have different lifecycles; RTK Query can manage API caching later.

## Example

Install `@reduxjs/toolkit` and `react-redux`. In `src/store.ts`:

```ts
import { configureStore, createSlice, type PayloadAction } from "@reduxjs/toolkit";
const filters = createSlice({
  name: "filters",
  initialState: { query: "" },
  reducers: { setQuery(state, action: PayloadAction<string>) { state.query = action.payload; } }
});
export const { setQuery } = filters.actions;
export const store = configureStore({ reducer: { filters: filters.reducer } });
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

Wrap the existing app in `<Provider store={store}>` once, importing Provider from `react-redux`. Preserve its router wrapper. In `src/hooks.ts`:

```ts
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./store";
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
```

In a component, read `useAppSelector(state => state.filters.query)`, call `useAppDispatch()`, and update with `dispatch(setQuery(event.target.value))` from an input's onChange.

## In My First App

A query shared between a service search input and a listing can live in a common parent or store. A transient dropdown does not need global state. Keep React components such as Lucide icons out of Redux state; store serializable icon names and adapt them at render time.

Toolkit's reducers use Immer, so the mutation-looking assignment above produces an immutable update. The same syntax is not permission to mutate ordinary React state.

## Practice

Render two components that read the same query, with one dispatching an update. Confirm both show the new value. Explain whether a page reload should preserve that value.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

Both subscribers update from the same store. The store alone does not persist across reloads. URL search parameters can be a better choice for a shareable search/filter state. Do not add persistence or Redux merely to toggle a single menu.

</details>

## Further reading

[Redux Toolkit quick start](https://redux-toolkit.js.org/tutorials/quick-start)

---

[← Connect React to the Spring Boot API](fs22-react-api-integration.md) · [Track overview](README.md) · [Admin security, testing and delivery checklist →](fs24-security-testing-and-delivery.md)
