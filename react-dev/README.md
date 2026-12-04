## YouTube Channel References

- codevolution
- Leela Web Dev
- Proacademy
- Naveen Automation Lab
- Code Stoic
- CodeWithAswin
- RoadSideCoder

## Websites References

1. Bharat Namaste React Timeline | Notes - https://github.com/Bharat2044/Namaste-React
2. Logo Creation - https://logo.com/dashboard
3. Typescript PropTypes - https://www.geeksforgeeks.org/reactjs-proptypes/ (Deprecated now in React 19)
4. npx create-react-app - https://create-react-app.dev/
5. Redux Github - - Reference - https://github.com/reduxjs/redux-toolkit/tree/e85eb17b39/docs/tutorials

## Fake APIs data (For Learning Purpose)

1. https://fakestoreapi.com/docs
2. https://reqres.in
3. https://restcountries.com/v3.1/all
4. https://httpbin.org/json
5. https://dummyjson.com

## Folder Structure

1. `react-dev `→ Fundamental React Concepts | React Hooks | React Router | Redux Toolkit
2. `react-redux` → Core (or) Vanilla Redux | Redux Thunk
3. `react-toolkit` → Redux Toolkit | Redux Saga
4. `react-styled-material` → React Material UI | Styled Components
5. `react-typescript` → React + Typescript

## React Project Initial Setup Using Parcel

- To initialize a package.json - `npm init`
- To install bundler - `npm install -D parcel`
- Running your local development server - `npx parcel index.html --port 3000 --no-cors --open`
- Installation of mandatory react packages - `npm install react react-dom`

## Core Redux Setup

- `npm install redux react-redux`
  - redux → core library for state management.
  - react-redux → official bindings to connect Redux with React components.

## Redux Toolkit Setup

- `npm install @reduxjs/toolkit react-redux`

## Redux Dev Tool Extension Setup

- Browser Extension Installation and Configuration
- Package Installation - `npm install --save-dev @redux-devtools/extension`
- `import { composeWithDevTools } from '@redux-devtools/extension';`
- Synchronous - `const store = createStore(rootReducer, composeWithDevTools());`
- Asynchronous - `const store = createStore(rootReducer, composeWithDevTools(applyMiddleware(...yourMiddlewares)));`

## Tailwind CSS Setup + Parcel

- Reference - https://tailwindcss.com/docs/installation/framework-guides/parcel
- VS Code Extension - Tailwind CSS Intellisense
- Package Installation - `npm install tailwindcss` and `npm install postcss`
- Edit your setting.json in vs code to get auto-suggestion of tailwincss classes after installing Tailwind CSS intellisense

```json
{
  "tailwindCSS.includeLanguages": {
    "javascript": "javascript",
    "html": "HTML"
  },
  "editor.quickSuggestions": {
    "strings": true
  }
}
```

## Common Errors in React Development

Error: You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before. Instead, call root.render() on the existing root instead if you want to update it.

## Uncaught Error: Actions must be plain objects. Instead, the actual type was: 'function'. You may need to add middleware to your store setup to handle dispatching other values, such as 'redux-thunk' to handle dispatching functions. See https://redux.js.org/tutorials/fundamentals/part-4-store#middleware and https://redux.js.org/tutorials/fundamentals/part-6-async-logic#using-the-redux-thunk-middleware for examples.

- You're not installed redux-thunk
- You'll need to make use of thunk middleware to perform asynchronous functions

## This error we will get in redux

## Uncaught Error: The slice reducer for key "product" returned undefined during initialization. If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined. If you don't want to set a value for this reducer, you can use null instead of undefined.

- You forgot to add initialState to reducer fuction
- You forgot to add default case in switch statement

## If HMR is not working then do the following to fix

- Ensure that your parcel version matches the installed `@parcel/transformer-react-refresh-wrap`
- If there’s a mismatch, uninstall the existing transformer and install the version that aligns with your Parcel release.
  - `npm uninstall @parcel/transformer-react-refresh-wrap`
  - `npm install @parcel/transformer-react-refresh-wrap@2.16.4`
- Clear caches and dependencies - `.parcel-cache | node_modules | package-lock.json`
- Reinstall the dependencies - `npm install`
- Restart the development server - `npm run start`
