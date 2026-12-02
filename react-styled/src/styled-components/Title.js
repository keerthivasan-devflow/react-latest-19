import styled from "styled-components";

export const Title = styled.div.attrs(() => ({ tabIndex: 0 }))`
  color: black;

  & ~ & {
    background: yellow; // <Title> as a sibling of <Title>, but maybe not directly next to it
  }

  & + & {
    background: lime; // <Title> next to <Title> - Immediate adjacent
  }

  .something-else & {
    border: 1px solid; // <Title> inside another element whose parent element labeled ".something-else"
  }
`;
