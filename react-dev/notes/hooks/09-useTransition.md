## const [isPending, startTransition] = useTransition()

useTransition() marks certain state updates as non-urgent. You should understand that useTransition() does not make expensive calculations faster. It changes the priority of rendering work.

1. Transition updates cannot be used to control text inputs. "The text inputs generate frequent updates while the user types, whereas checkboxes and radio buttons generally generate occasional updates when the user changes their selection."

2. The function passed to `startTransition()` must be synchronous.

3. Transition updates are interruptible. If an urgent update occurs while React is rendering a transition update, React pauses or abandons that rendering work, handles the urgent update first, and then restarts the transition rendering with the latest state.

## useTransition vs useDeferredValue

- useTransition(() => setState()) vs useDeferredValue(state)
- Return value differs between them
