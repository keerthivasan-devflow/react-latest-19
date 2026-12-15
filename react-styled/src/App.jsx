import { MuiButton, MuiButtonGroup } from "./mui-components/MuiButton";
import "./App.css";
import MuiStack from "./mui-components/MuiStack";

const App = () => {
  return (
    <div className="app-container">
      <h1>App Component</h1>
      <MuiButton />
      <br />
      <MuiButtonGroup />
      <br />
      <MuiStack />
    </div>
  );
};

export default App;
