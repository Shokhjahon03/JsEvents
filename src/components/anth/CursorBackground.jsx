import { useEffect, useState } from "react";

const CursorBackground = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1]">
      <div
        className="w-34 h-34 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 opacity-30 blur-3xl transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${position.x - 66}px, ${position.y - 70}px)`,
        }}
      ></div>
    </div>
  );
};

export default CursorBackground;
