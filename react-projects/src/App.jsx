import "./App.css";
import Accordion from "./components/accordion/Accordion";
import FileExplorer from "./components/file-explorer/FileExplorer";
import AnimatedProgressBar from "./components/progress-bar/AnimatedProgressBar";
import ProgressBar from "./components/progress-bar/ProgressBar";
import SearchBar from "./components/search-bar/SearchBar";
import StarRating from "./components/star-rating/StarRating";
import Todo from "./components/todolist/Todo";

function App() {
  const bars = [0, 15, 25, 35, 45, 60, 75, 90, 100];
  return (
    <>
      <div className="app-container">

        {/* <Accordion /> */}

        {/* {bars.map((bar, index) => (
          <ProgressBar progress={bar} key={index} />
        ))} */}

        {/* {bars.map((bar, index) => (
          <AnimatedProgressBar progress={bar} key={index} />
        ))} */}

        {/* <Todo /> */}

        {/* <SearchBar /> */}

        {/* <FileExplorer /> */}

        <StarRating />

      </div>
    </>
  );
}

export default App;
