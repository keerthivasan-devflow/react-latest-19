## Event Listener vs Event Handler

- Event Listener → The mechanism attached to an element that waits for a specific trigger (such as a click or keystroke).
- Event Handler → The actual callback function containing the code that executes once the event fires.

- Web Browser automatically passes an event object as an argument to the event handler when the event occurs.
- No need to explicitly pass the event object.
- The parameter name `event` is not mandatory. You can call it anything else.

## Three Ways to Attach Event Handlers to DOM Elements

1. Inline Event Listener – JavaScript code is written directly inside the HTML element using an event attribute. The challenge with this approach is that – It makes the code difficult to maintain, manage, and debug.

2. Inline-Property Event – You can assign only one handler at a time to a particular event property.

3. Event Listener – The addEventListener() method is used to attach an event handler to an HTML element. The advantage with approach is that – An HTML element can have multiple listeners to the same element.
   - addEventListener() attaches an event handler to the selected HTML element.
   - The first argument specifies the event type (click).
   - The second argument specifies the callback function that should execute when the event occurs.
   - removeEventListener() can be used to remove the event listener.
   - Supports additional configuration options such as `{ once: false, capture: false, passive: false }`.

- An HTML element can have multiple event handlers and each event handler executes when its corresponding event occurs.
- Example
  - When the mouse enters the product card, display an overlay effect → `onmouseenter()`
  - When the mouse leaves the product card, hide the overlay effect → `onmouseleave()`
  - When the user clicks the product card, display additional product details → `onclick()`

## Options Object

- By default, addEventListener() handles events during the bubbling phase.
- To register an event handler during the capturing phase, pass `true` as the third argument
- The third argument of addEventListener() can be either a boolean value or an options object.
- By default, all three options are `false` when omitted.

- capture – Event handler executes during bubbling phase.
- once – Event handler can execute multiple times.
- passive – Event handler is allowed to call preventDefault().

## Potential Problems Caused by Not Removing Event Listeners

1. Memory leaks – If you attach listeners to elements that later get removed from the DOM, the handler may keep references alive
2. Performance overhead – Too many listeners can slow down the page.
3. Unexpected behavior – Old listeners may still fire when you don’t want them to.

## event.target vs event.currentTarget

- `event.target` → Which element did the user actually click?
- `event.currentTarget` → This is the element where the event handler is attached to.
- Example
  - Here, the onClick event handler is attached only to the `<section>` element.
  - But because of event bubbling, clicking the `<h2>` or `<p>` also triggers the section's event handler.

## Event Delegation

Event delegation means attaching an event listener to a common parent and handling events from its child elements using event bubbling.

1. Document-level event delegation (React 16)
   - `document` is the target where the event listener is attached.
   - When the button is clicked, the click event bubbles up through the DOM.
   - The event reaches document.
   - React handles the event there.

2. Root-level event delegation (React 17)
   - `rootNode` refers to the `div#root` element.
   - When the button is clicked, the event bubbles up to `div#root`.
   - React handles the event at the root container itself.

3. Declarative event handling means that wvent handler registration in JSX Elements.
4. Direct event binding (or Direct event listener attachment). This directly attaches a native browser event listener to an individual DOM element.
