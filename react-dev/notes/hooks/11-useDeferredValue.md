## useDeferredValue(value, initialValue)

Note: useDeferredValue() does not debounce input or delay updates by a fixed amount of time. It lets react prioritize urgent updates over less urgent rendering work.

When an update happens inside a Transition (startTransition), React already treats that update as a low-priority update. Therefore the deferred value doesn't need to delay it again. It immediately returns the new value without creating another deferred render.

useDeferredValue() is integrated with `<Suspense>`. If the background update caused by a new value suspends the UI, the user will not see the fallback. They will see the old deferred value until the data loads.

There is no fixed delay caused by deferred value itself. As soon as react finishes the original re-render and will immediately start working on the background re-render with the new deferred value.

The deferred value does not by itself prevent extra network requests.

The background re-render is interruptible.