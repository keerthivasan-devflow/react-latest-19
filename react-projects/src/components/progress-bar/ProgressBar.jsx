const ProgressBar = ({ progress }) => {
  return (
    <div className="progressbar-container">
      <div
        className="progressbar"
        style={{
          backgroundColor: progress < 5 ? "#fff" : "green",
          color: progress < 5 ? "#000" : "#fff",
          transform: `translateX(${progress - 100}%)`,
        }}
        
        // style={{
        //   backgroundColor: progress < 5 ? "white" : "green",
        //   color: progress < 5 ? "#000" : "#fff",
        //   width: `${progress}%`,
        // }}

        role="progressbar"
        aria-valuenow={progress}
        aria-valuemax={100}
        aria-valuemin={0}
      >
        {progress}%
      </div>
    </div>
  );
};

export default ProgressBar;
