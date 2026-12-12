const ProgressBar = ({ progress }) => {
  return (
    <div className="progressbar-container border border-gray-300 rounded-xl h-6 overflow-hidden m-2">
      <div
        className="progressbar text-right font-bold px-2"
        // style={{
        //   backgroundColor: progress < 5 ? "white" : "green",
        //   color: progress < 5 ? "black" : "white",
        //   width: `${progress}%`,
        //   transition: "width 0.5s ease-in",
        // }}

        style={{
          backgroundColor: progress < 5 ? "white" : "green",
          color: progress < 5 ? "black" : "white",
            transform: `translateX(${progress - 100}%)`,
        }}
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
