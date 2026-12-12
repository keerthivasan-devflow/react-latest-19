import { useEffect, useState } from "react";

const AnimatedProgressBar = ({ progress }) => {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    setTimeout(() => setAnimatedProgress(progress), 500);
  }, [progress]);

  return (
    <div className="progressbar-container border border-gray-300 rounded-xl h-6 overflow-hidden m-2">
      <div
        className="progressbar text-right font-bold px-2"
        style={{
          backgroundColor: animatedProgress < 5 ? "white" : "green",
          color: animatedProgress < 5 ? "black" : "white",
          transform: ` translateX(${animatedProgress - 100}%)`,
          transition: "0.5s ease-in",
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

export default AnimatedProgressBar;
