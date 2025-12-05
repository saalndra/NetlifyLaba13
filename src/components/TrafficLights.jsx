import React, { useEffect, useRef } from "react";
import { animate } from "motion";
import Light from "./Light";
import { useTrafficLights } from "../context/TrafficLightsContext";
import { useAuth } from "../context/AuthContext";

const TrafficLights = ({ direction = "vertical" }) => {
  const { currentColor, onColorChange } = useTrafficLights();
  const { isAuthenticated } = useAuth();
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.style.opacity = 0;
    container.style.transform =
      direction === "horizontal" ? "translateX(-100px)" : "translateY(100px)";
    container.offsetHeight;

    animate(container, { opacity: 1, transform: "translate(0,0)" }, { duration: 0.6 });
  }, [direction]);

  const handleClick = (color) => {
    if (isAuthenticated) {
      onColorChange(direction, color);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div
        ref={containerRef}
        className={`card bg-base-300 shadow-2xl p-6 flex ${
          direction === "horizontal" ? "flex-row" : "flex-col"
        } items-center justify-center gap-4 ${
          direction === "horizontal" ? "h-20" : "w-24"
        } ${!isAuthenticated ? "opacity-50" : ""}`}
      >
        <Light 
          color="red" 
          active={currentColor[direction] === "red"} 
          onClick={() => handleClick("red")}
          disabled={!isAuthenticated}
        />
        <Light 
          color="yellow" 
          active={currentColor[direction] === "yellow"} 
          onClick={() => handleClick("yellow")}
          disabled={!isAuthenticated}
        />
        <Light 
          color="green" 
          active={currentColor[direction] === "green"} 
          onClick={() => handleClick("green")}
          disabled={!isAuthenticated}
        />
      </div>
      {!isAuthenticated && (
        <div className="alert alert-warning mt-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>Для використання світлофорів необхідно увійти в систему</span>
        </div>
      )}
    </div>
  );
};

export default TrafficLights;
