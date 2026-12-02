// Example 1: Getting the theme without styled components via withTheme() - HOC
export const withTheme = (Component) => {
  return (props) => {
    const theme = {
      color: "#4ad70e",
      fontSize: "1em",
      margin: "1em",
      padding: "0.25em 1em",
      border: "2px solid #4ad70e",
      borderRadius: "3px",
      backgroundColor: "#fff",
    };
    return <Component {...props} theme={theme} />;
  };
};

export const Button = ({ theme }) => (
  <button
    style={{
      color: theme.color,
      fontSize: theme.fontSize,
      margin: theme.margin,
      padding: theme.padding,
      border: theme.border,
      borderRadius: theme.borderRadius,
      backgroundColor: theme.backgroundColor,
    }}
  >
    Click Me
  </button>
);

export const ThemedButton = withTheme(Button);
