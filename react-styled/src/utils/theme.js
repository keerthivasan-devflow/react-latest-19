import { createGlobalStyle } from "styled-components";

export const darktheme = {
  backgroundColor: "#000",
  color: "#fff",
};

export const lighttheme = {
  backgroundColor: "transparent",
  color: "#000",
};

export const GlobalStyle = createGlobalStyle`
  body {
    background-color: ${({ theme }) => theme.backgroundColor};
    color: ${({ theme }) => theme.color};
  }`;
