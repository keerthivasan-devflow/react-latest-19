## Styled-Components - CSS-in-JS styling solution for React and React-Native

It uses tagged template literals which allows us to write plain CSS that is scoped to a single component inside your javascript code.

## Features

1.  Automatic Critical CSS - which components are rendered on screen only those styles are injected
2.  No Class Bugs - This library generates unique classes for every style. Never worry about duplication, overlap and mispell.
3.  Easier Deletion of CSS - Each style is specific to a component and deleting unwanted component will also delete the styles also.
4.  Dynamic Styling - Styles will be applied based on props as per necessity.
5.  Painless maintenance
6.  Automatic Vendor Prefixing

## Styled-Components vs Extending-Styled Components

1. styled.tag`` → This creates a new styled component based directly on a native HTML element.
2. styled(Component) → Builds on top of an existing styled-component, reusing and extending its styles. It inherits all styles and behavior from the base component and then applies additional or overriding styles.

## Style Objects

Styled-components allows you to define styles using plain JavaScript objects instead of template literals. This is particularly useful if you prefer object notation or want to dynamically construct styles.

1. Object notation - Instead of writing CSS inside backticks, you pass a plain object with camelCased property names and values as strings.
2. Dynamic styles - You can use functions that return objects based on props.
