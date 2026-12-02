import {
  BaseButton,
  Primary,
  Secondary,
  Warning,
  Title,
} from "./styled-components/Components";

import { Box } from "./css-modules/Box";
import { Card } from "./css-modules/Card";

import { useState } from "react";
import { ThemeProvider } from "styled-components";
import { darktheme, GlobalStyle, lighttheme } from "./utils/theme";
import { ThemedButton } from "./styled-components/withTheme";
import "./App.css";

const App = () => {
  let [isDark, setIsDark] = useState(false);
  return (
    <>
      <section className="btn btn-dark-mode">
        <BaseButton type="button" onClick={() => setIsDark(!isDark)}>
          {isDark ? "Light Mode" : " Dark Mode"}
        </BaseButton>
      </section>

      <ThemeProvider theme={isDark ? darktheme : lighttheme}>
        <GlobalStyle />
        <section className="btn-container">
          <BaseButton>Contact Us</BaseButton>
          <Primary>Primary Button</Primary>
          <Secondary $variant={"outline"}>Secondary Button Outlined</Secondary>
          <Secondary>Secondary Button Colored</Secondary>
          <Warning>Warning Button</Warning>
          <ThemedButton>Themed Button</ThemedButton>
        </section>

        <section className="wrapper-container">
          <Box>Box Component</Box>
          <Card>Card Component</Card>
        </section>

        <section className="title-section">
          <Title>Default Thing Component</Title>
          <Title>Indicates immediate Thing Component(+)</Title>
          <Title className="something">The sun is shining...</Title>
          <div>Pretty nice day today.</div>
          <Title>Don't you think?</Title>
          <div className="something-else">
            <Title>Splendid.</Title>
          </div>
        </section>
      </ThemeProvider>
    </>
  );
};

export default App;
