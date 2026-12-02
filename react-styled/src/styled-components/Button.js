import styled from "styled-components";

export const BaseButton = styled.button.attrs({
  type: "button",
  className: "btn btn-base",
})`
  color: #000;
  font-size: 1em;
  margin: 1em;
  padding: 0.25em 1em;
  border: 2px solid #000;
  border-radius: 3px;
  background-color: #fff;
`;

export const Primary = styled(BaseButton)`
  border: 2px solid #1e0e7a;
  color: #1e0e7a;
`;

export const Secondary = styled(BaseButton)`
  border: ${({ $variant }) => {
    return $variant === "outline" ? "2px solid #2b7b33" : "transparent";
  }};
  color: ${({ $variant }) => {
    return $variant === "outline" ? "#2b7b33" : "#fff";
  }};

  background-color: ${({ $variant }) => {
    return $variant === "outline" ? "#fff" : "#2b7b33";
  }};

  &:hover {
    background-color: ${({ $variant }) =>
      $variant === "outline" ? "#2b7b33" : "#fff"};
    color: ${({ $variant }) => ($variant === "outline" ? "#fff" : "#2b7b33")};
    border: ${({ $variant }) => {
      return $variant === "outline" ? "transparent" : "solid 2px #2b7b33";
    }};
  }
`;

export const Warning = styled(BaseButton)`
  border: 2px solid #f51515;
  color: #f51515;

  &:hover {
    background-color: #f51515;
    color: #fff;
  }
`;
