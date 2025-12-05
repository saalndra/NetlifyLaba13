import React, { useRef, useState } from "react";
import { animate } from "motion";

const Light = ({ color, active, onClick, disabled = false }) => {
  const ref = useRef(null);
  const [blinking, setBlinking] = useState(false);

  const handleClick = () => {
    if (disabled) return;
    
    if (!blinking) {
      setBlinking(true);
      const element = ref.current;
      animate(
        element,
        { filter: ["brightness(1)", "brightness(1.5)", "brightness(0.3)", "brightness(1)"] },
        { duration: 0.6 }
      ).finished.then(() => setBlinking(false));
    }
    onClick();
  };

  return (
    <div
      ref={ref}
      className={`light ${color} ${active ? "active" : ""} ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
      aria-label={`${color} light${active ? " (active)" : ""}${disabled ? " (disabled)" : ""}`}
      onClick={handleClick}
      style={{ cursor: disabled ? "not-allowed" : "pointer" }}
    />
  );
};

export default Light;
