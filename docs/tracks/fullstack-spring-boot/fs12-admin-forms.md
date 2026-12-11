<!-- Generated from tracks/fullstack-spring-boot/fs12-admin-forms.mdx. Edit the MDX source. -->

[Track overview](README.md)

# Typed admin forms and validation

Classroom recap · 10 min read

## Learn

A controlled input takes its value from React state and updates that state on change. Preventing the form's default submit lets JavaScript handle the request. A login screen alone does not authenticate anyone.

## Example

```tsx
import { useState, type ComponentProps } from "react";
export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const submit: NonNullable<ComponentProps<"form">["onSubmit"]> = event => {
    event.preventDefault();
    setMessage("Form is ready. Connect the server login endpoint in the security module.");
  };
  return <form onSubmit={submit} className="mx-auto grid max-w-sm gap-4">
    <h1>Admin sign in</h1>
    <label>Username<input required autoComplete="username" value={username} onChange={event => setUsername(event.target.value)} /></label>
    <label>Password<input required type="password" autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} /></label>
    <button type="submit">Sign in</button>
    <p role="status">{message}</p>
  </form>;
}
```

Deriving the handler type from React's form props follows the installed React types, avoiding dependence on a particular event alias. Browser `required` validation improves feedback; server validation is still necessary.

## In My First App

The existing `/admin/login` is a UI stage. Keep passwords out of JavaScript source, local storage, logs and URLs. Do not make `isLoggedIn = true` or a hardcoded password the protection for admin APIs. The final module describes server-enforced authentication and authorization.

## Practice

Submit with an empty field and observe native validation. Then submit both fields and confirm the message appears without navigating into the dashboard as an authenticated user.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

The form stops a full page submission and displays a placeholder status. It deliberately makes no claim that a session exists. Actual authentication requires a backend response and server-enforced permissions on every protected operation.

</details>

---

[← Service data, slugs and dynamic detail pages](fs11-service-slugs-and-details.md) · [Track overview](README.md) · [Admin layout, sidebar and dashboard components →](fs13-admin-layout-and-components.md)
