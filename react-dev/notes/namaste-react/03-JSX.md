## PART - 1

Add your custom scripts for "start", "build", and "test" inside the "scripts" section of the `package.json` file.
To start your local server, run the following command: `npm start` (or `npm run start`).

Note: `npm start` is a shorthand command that works only for "start" because it is a reserved keyword in NPM. However, it will not work for "build". Instead, you should execute `npm run build` to build the project.

## Part - 2

1. Are React elements and HTML elements the same?
2. What is the drawback of using React.createElement()?
3. `const Heading = <div>JSX Header Component</div>` → Is this again a HTML Element or React Element?

- Compilation Process - JSX is converted into React.createElement() calls _(Babel transpiles JSX into browser-compatible JavaScript)_, which produce React elements (virtual DOM objects). These React elements are used to efficiently update the real DOM in the browser _(The `render()` method then converts this React element into HTML)_.

## PART - 3

## Understanding JSX: Syntax, Conventions, and Rendering HTML in React

- JSX is not a part of React. It is HTML-Like or XML-Like syntax.
- JSX is developer-friendly.
- Self-closing tags must also be properly closed.
- Some attributes need to be written in camel case. Exception `aria-* and data-*` attributes keep their standard hyphens.
- There should be a single root element.
- If there are multiple lines of JSX code then wrap them in parentheses so Babel can clearly identify where the JSX begins and ends.
- Use curly braces to inject any valid javaScript expression into your markup. . You cannot put `if/else` statements or `for` loops directly inside {}. Instead, use ternary operators or logical-and operator and array.map() etc.
- Browsers do not understand JSX directly. Therefore, `parcel` uses `babel` to transpile JSX into regular javascript before the code is executed by the browsers' V8 engine.
- Any data embedded within JSX curly braces ({}) is automatically escaped by React to prevent the execution of malicious code. This helps protect against Cross-Site Scripting (XSS) attacks.

## PART - 4

## React Component

1. What is a component?
2. What are the two types of components?
   - Functional Component → A regular JavaScript function (Recommended Approach)
   - Class Component → A component defined using ES6 class syntax (Legacy way of writing components)
3. React Instance vs React Element vs React Component
4. What is Component Composition? → Generally, Nested Components

Important Note: Always start the component name with a capital letter; otherwise, an error will be thrown.

## PART - 5

- Is there any difference between rendering a React component using <HeaderComponent /> versus calling it directly as {HeaderComponent()}
- `<HeaderComponent />`
  - React sees this as a component definition.
  - React.createElement(HeaderComponent, null);
  - React takes care of creating a React element.
  - Managing the component lifecycle (hooks, state, effects).
  - Handling reconciliation (virtual DOM diffing).
  - Ensuring updates happen correctly when props/state change.

- `{HeaderComponent()} (function call)`
  - This is just a plain JavaScript function call.
  - It executes Header Component immediately and returns whatever JSX or React element the function produces.
  - React does not treat it as a component.
    - No lifecycle methods.
    - No hooks (calling hooks outside React’s render cycle will throw errors).
    - No reconciliation — React just sees the returned element as static output.
