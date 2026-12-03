## What is an Error Boundary?

Yes — React gives you ways to catch errors at the component level so that one broken component doesn’t crash your entire app. The main mechanism is called an Error Boundary.

- It’s a special React component that wraps around other components.
- If any child component throws an error during rendering, lifecycle methods, or constructors, the error boundary catches it.
- Instead of breaking the whole app, you can show a fallback UI like "Something went wrong".

## Where It Helps

- Component isolation: Wrap risky components (like charts, third-party widgets) so they don’t break the rest of the UI.
- Logging: Send error details to monitoring tools (Sentry, LogRocket, etc.).
- User experience: Show a friendly message instead of a blank screen.

## Limitations

Error boundaries do not catch:

- Errors inside event handlers.
- Errors in async code like `setTimeout`, `fetch`.
- Errors in server-side rendering.
- Errors thrown in the error boundary itself.

## Example

```jsx
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    // Update state so next render shows fallback
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // You can log error details to a service
    console.error("Error caught in component:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <h2>Oops! Something went wrong.</h2>;
    }
    return this.props.children;
  }
}
```
