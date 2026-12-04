## 1. Shallow Comparison

- https://sharafath.hashnode.dev/shallow-vs-deep-comparison-in-javascript-unlocking-reacts-performance-secrets

- For primitive values, it compares their actual values.
- For objects and arrays, it compares their references (memory addresses), not their internal properties or elements.

## 2. Deep Comparison

- This checks the actual contents of objects and arrays, including their nested properties. It recursively compares the values at every level instead of comparing only references.

1. React.memo() and Pure Component
2. Hooks (useEffect, useMemo, useCallback)
3. State Updates (useState)

## React.memo()

React.memo() is a higher-order component (HOC) used to optimize performance by skipping the re-rendering of a component if its props haven't changed. By default, when a parent component re-renders, all of its child components re-render as well—regardless of whether their props changed. Wrapping a child component in memo forces React to cache (memoize) the rendered output and reuse it unless a prop reference changes.

- React.memo() memoizes a functional component.
- React.memo() performs a shallow comparison of props by default. For objects, arrays and functions, it compares references rather than their contents. Because javascript recreates objects and functions on every single render, their memory references change, causing React.memo() to fail and trigger a re-render anyway.

## How to fix reference issues

1. Functions - Wrap functions passed as props in a useCallback hook to preserve their reference.
2. Objects or Arrays - Wrap them in a useMemo hook in the parent component before passing them down.

## A fundamental difference between memo() vs useMemo() vs useCallback

- React.memo() → Memoizes a component.
- useMemo() → Memoizes a calculated value.
- useCallback() → Memoizes a function reference.
