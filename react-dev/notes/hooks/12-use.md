## use(context) vs use(promise) vs use()

## 1. Promises passed to use() must be cached

- A promise should be created only once and reused across renders.
- If a promise is created inside a component, a new promise is created every time the component renders.
- When `use(promise)` suspends rendering, React may render the component again.
- During that retry, a new promise is created, so React receives a different promise and suspends again.
- This can cause the Suspense fallback to appear repeatedly, and the actual content may never appear.

Note: Create the promise outside the component or use a suitable caching mechanism to reuse the same promise.

## 2. Wrap components with Suspense

- When a component reads a pending promise using `use()`, React suspends that component's rendering.
- Wrap that component (or the subtree that reads the promise) inside a `Suspense` boundary.
- This allows React to show the fallback UI only for that subtree while the promise is pending.

## 3. Rules of use()

- `use()` must be called inside a React component or a custom Hook.
- Unlike other Hooks, `use()` can be called inside conditions (`if`) and loops (`for`).
- `use()` cannot be used to read Context inside Server Components.
