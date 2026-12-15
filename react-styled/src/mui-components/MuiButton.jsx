import { Button, ButtonBase, ButtonGroup } from "@mui/material";

const MuiButton = () => {
  return (
    <div>
      <Button disabled disableElevation variant="contained" color="secondary">
        Home
      </Button>
      <Button variant="contained" color="success">
        Products
      </Button>
      <Button variant="contained" color="error">
        Contact Us
      </Button>
    </div>
  );
};

const MuiButtonGroup = () => {
  return (
    <div>
      <ButtonGroup variant="contained" orientation="vertical">
        <Button>Home</Button>
        <Button>Products</Button>
        <Button>Contact Us</Button>
        <Button>Sign Up</Button>
      </ButtonGroup>
    </div>
  );
};

export { MuiButton, MuiButtonGroup };
