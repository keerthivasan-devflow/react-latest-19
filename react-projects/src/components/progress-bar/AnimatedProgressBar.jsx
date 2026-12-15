import { useEffect, useState } from "react";

const AnimatedProgressBar = ({ progress }) => {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    setTimeout(() => setAnimatedProgress(progress), 500);
  }, [progress]);

  return (
    <div className="progressbar-container">
      <div
        className="progressbar"
        style={{
          backgroundColor: animatedProgress < 5 ? "#fff" : "green",
          color: animatedProgress < 5 ? "#000" : "#fff",
          transform: `translateX(${animatedProgress - 100}%)`,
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
