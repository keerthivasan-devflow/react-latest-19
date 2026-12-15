import "./App.css";
import ProgressBar from "./components/progress-bar/ProgressBar";
import AnimatedProgressBar from "./components/progress-bar/AnimatedProgressBar";
import Accordion from "./components/accordion/Accordion";
import FileExplorer from "./components/file-explorer/FileExplorer";
import Todo from "./components/todolist/Todo";
import StarRating from "./components/star-rating/StarRating";
import SearchBar from "./components/search-bar/SearchBar";
import TestComponent from "./components/TestComponent";

const bars = [0, 15, 25, 35, 45, 60, 75, 90, 100];

function App() {
  return (
    <>
      <div className="app-container">
        {/* {bars.map((bar, index) => (
          <ProgressBar key={index} progress={bar} />
        ))} */}

        {/* {bars.map((bar, index) => (
          <AnimatedProgressBar key={index} progress={bar} />
        ))} */}

        {/* <Todo /> */}

        {/* <Accordion /> */}

        {/* {bars.map((bar, index) => (
          <ProgressBar progress={bar} key={index} />
        ))} */}

        {/* <SearchBar /> */}

        {/* <FileExplorer /> */}

        {/* <StarRating /> */}

        <TestComponent />
      </div>
    </>
  );
}

export default App;
