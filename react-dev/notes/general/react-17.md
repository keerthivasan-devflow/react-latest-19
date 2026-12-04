## React 17 Features

1. Gradual Updates – Focused mainly on gradual upgrades and improvements but concurrent features were not publicly available.

It is a process of upgrading an application from one version to another without requiring the entire application to be migrated at once. The developer might need to migrate the entire application and all its components together without gradual updates.

- Upgrade the `React` version.
- Gradually migrate or update components when needed.
- Keep older and newer React component trees working together during migration. The developers don't necessarily need to update all 100 components immediately.

2. New JSX Transform – Compilers can now transform JSX without requiring you to explicitly import React from 'react' in every file, resulting in slightly smaller bundle sizes.

3. Root-Level Event Delegation – React attaches event handlers to the root DOM container (rootNode.addEventListener()) rather than the document level. This resolves conflicts when integrating React with jQuery or other non-React code

4. Removal of Event Pooling – Synthetic event objects are no longer reused across events. You can now read event properties asynchronously without calling e.persist().

5. Asynchronous useEffect Cleanup – Before React 17, useEffect cleanup functions ran synchronously during the commit phase, before the browser painted the updated screen (for normal updates). From React 17 onwards, React generally runs useEffect cleanup functions asynchronously after the screen has been updated and painted.

## React 18 Features

1. Concurrent rendering

2. Automatic batching – Groups multiple state updates into a single re-render—including updates inside promises, setTimeout, and native event handlers—not just React event handlers.

3. Transitions (startTransition & useTransition) – Separates urgent updates (like typing in an input) from non-urgent updates (like filtering a large list).

4. New root & streaming APIs – Uses `createRoot` and `hydrateRoot` in `react-dom/client` to enable concurrent features, plus `renderToPipeableStream` and `renderToReadableStream` for streaming server-side rendering (SSR).

5. New hooks – Adds useId, useTransition, useDeferredValue, useSyncExternalStore, and useInsertionEffect.

6. Strict Mode updates – Simulates mounting, unmounting, and remounting components in development to catch side-effect bugs early.

## Automatic Batching in React 16

React groups multiple state updates together and performs a single re-render instead of re-rendering the component after every state update. This feature is called Automatic Batching.

## Automatic Batching in React 18 → Extended to Asynchronous Operations

Automatic batching groups multiple state updates into a single re-render, regardless of whether they occur inside an event handlers, setTimeout callbacks, Promise callbacks, or native event handlers.

```js
// const exampleRoot = createRoot(document.getElementById("root"));
// exampleRoot.render(<App />);

// setTimeout(() => {
//   exampleRoot.unmount();
//   console.log("App unmounted!");

//   try {
//     exampleRoot.render(<App />);
//   } catch (err) {
//     console.log(err);
//   }
//   const root = createRoot(document.getElementById("root"));
//   root.render(<App />);
// }, 5000);
```
