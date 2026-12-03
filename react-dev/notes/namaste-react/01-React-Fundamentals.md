## PART - 1

1. How to write a "Hello World" program using Pure HTML?
2. How to write a "Hello World" program using JavaScript?
3. How to write a "Hello World" program using React?
4. Integrating React into project via Content Delivery Network
   - What are the two types of links available for React? - `react.development.js` and `react-dom.development.js`
   - Why can't we merge these two files into one?

## "react.development.js" vs "react-dom.development.js"

1.  `react.development.js`
    This is core library and also provides the functionality required to create and manage react components. It also provides hooks concept for functional component later react 16. React creates a react element describing what should be rendered. However, React itself does not directly render this element into the browser DOM.

2.  `react-dom.development.js`

- This file provides the functionality required to render React elements into the browser DOM.

React separates its core functionality from rendering functionality. This allows the same React core concepts (components, hooks, and state) to be used with different renderers for different environments.

## PART - 2

1. How to create a "Hello World" using React?
2. What is `React.createElement()` and how many arguments can it accept?
3. What is the `ReactDOM.createRoot()` method?
4. What is the `render()` method?
   The `render()` method is responsible for taking the React element as an argument, converting it into the corresponding DOM element (e.g., an `h1` tag), and placing it into the DOM tree so that the browser can understand and display it.

5. What is the most expensive (time consuming) operation on a webpage?
   DOM Operation - When a webpage becomes more interactive and the DOM tree changes frequently, this operation becomes costly. To optimize this, libraries have been introduced.

## PART 3

1. Explain the second parameter in React.createElement()?
2. What does React.createElement() actually return?
3. Is JSX required to build a React component?

## Possible Attributes In An Object - React.createElement()

1. "key": unique identifier for React’s reconciliation (not part of props).
2. "ref": reference to access the DOM node directly.
3. "className": applies CSS class "primary" to the button.
4. "style": inline style object, here setting text color to blue.
5. "onClick": event handler that shows an alert when clicked.
6. "customProp": arbitrary custom property passed to the element.
7. "Click Me": child text node rendered inside the button.

## PART 4

1. How to create hierarchial structure of React Elements in React?
2. How to create siblings React Element?
3. What is the outcome of executing the code line below?
   `const Header = React.createElement("div", {}, "Hello World From React");`

- React doesn’t immediately create a DOM node. Instead, it returns a plain JavaScript object called a React element.
- React elements by themselves don’t render anything. The rendering happens when you pass them to ReactDOM.
- ReactDOM receives the React element object.
- It walks through the object and builds a virtual DOM tree — an in-memory representation of what the UI should look like.
- ReactDOM then compares this virtual DOM tree with the actual browser DOM.
- It creates or updates the necessary real DOM nodes (<div>Hello World From React</div>) and inserts them into the page.

## Part 5

1. Is it necessary to include the crossorigin attribute in our own script tag, such as <script src="App.js">?
2. What happens if we change the sequence or order of script tags? `Refer to beginner.html`
