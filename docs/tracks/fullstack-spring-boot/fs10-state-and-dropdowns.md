<!-- Generated from tracks/fullstack-spring-boot/fs10-state-and-dropdowns.mdx. Edit the MDX source. -->

[Track overview](README.md)

# State, events and the Services dropdown

Classroom recap · 10 min read

## Learn

State is data React remembers between renders. Calling a setter schedules an update. A functional update such as `setIsOpen(previous => !previous)` calculates from the previous value.

A services dropdown is navigation revealed by a button. Ordinary links inside a disclosure do not need ARIA menu roles, which would imply a different keyboard interaction model.

## Example

```tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";
export default function ServicesMenu() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative" onKeyDown={event => {
      if (event.key === "Escape") {
        setIsOpen(false);
        event.currentTarget.querySelector("button")?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
    }}>
      <button type="button" aria-expanded={isOpen} aria-controls="service-links"
        onClick={() => setIsOpen(previous => !previous)} className="flex items-center gap-2">
        Services {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      <div id="service-links" hidden={!isOpen} className="absolute left-0 top-full z-20 w-56 rounded-xl border bg-white p-3 shadow-lg">
        <Link to="/services/web" onClick={() => setIsOpen(false)} className="block p-2">Web Development</Link>
        <Link to="/services/cloud" onClick={() => setIsOpen(false)} className="block p-2">Cloud Solutions</Link>
      </div>
    </div>
  );
}
```

## In My First App

Generate these links from the existing service data instead of maintaining a separate list. Close the menu after selecting a link. `isActive` is supplied by NavLink, not by an ordinary button. For a section button, use `useMatch('/services/*')` or derive state from the location.

## Practice

Open with Enter, Tab to a link, press Escape, and try a touch-sized viewport. Confirm focus returns to the trigger after Escape and the menu closes when focus leaves the disclosure.

## Check your understanding

<details>
<summary>Show answer and explanation</summary>

Click, Enter and Space work with a native button. Tab follows the normal link order. `aria-expanded` communicates visibility but does not implement behaviour by itself. Avoid hover as the only way to open navigation.

</details>

---

[← React Router, shared layouts and navigation](fs09-routing-and-shared-layouts.md) · [Track overview](README.md) · [Service data, slugs and dynamic detail pages →](fs11-service-slugs-and-details.md)
