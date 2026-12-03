## Accessible Rich Internet Applications (ARIA) Attributes

These are special attributes used to improve the accessibility of web pages, especially for people who use assistive technologies such as screen readers.

- ARIA attributes improve accessibility – particularly for screen reader users.
- ARIA attributes do not change the visual appearance of HTML elements.
- ARIA attributes do not automatically add functionality or behavior to elements. JS may be required to update their states.
- Prefer semantic HTML elements over adding ARIA attributes unnecessarily.

```js
aria-hidden="true" or aria-hidden="false"
aria-expanded="false" or aria-expanded="true"
aria-checked="true" or aria-checked="false"
aria-disabled="true" or aria-disabled="false"
aria-describedby="password-info"
aria-labelledby="password-info"
aria-label="password-info"
// Indicates that an element's content may change dynamically and that screen readers should be notified about those changes.
aria-live="off" or aria-live="polite" or aria-alive="assertive"
```

## Basic Usage of useId()

Note: useId() is meant for accessibility attributes like linking `input` and `label` element.

The main advantage of useId() is that it "prevents hydration mismatches" by generating the same unique ID on both the server (during SSR) and the client.

This should not be used to generate list keys. The list keys should be generated from the data to uniquely identify each item in a list. useId() cannot also be used in async server components. Why is `useId()` not suitable for generating keys in lists?

1. useId() generates a unique ID every time a component is rendered.
2. Keys might change between renders.
3. React will think items are fresh and unnecessarily re-render them.
4. This breaks performance optimizations and can cause subtle bugs.

## Best Practice – Handling Multiple Related Elements

You do not need to call useId() multiple times if a component has several elements. Instead, call it once to generate a base prefix and append suffixes manually.

```jsx
import { useId } from "react";

function ContactForm() {
  const baseId = useId();

  return (
    <form>
      <label htmlFor={baseId + "-email"}>Email</label>
      <input id={baseId + "-email"} type="email" />

      <label htmlFor={baseId + "-phone"}>Phone Number</label>
      <input id={baseId + "-phone"} type="tel" />
    </form>
  );
}
```
