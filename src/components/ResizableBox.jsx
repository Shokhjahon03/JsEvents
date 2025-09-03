import { useState } from "react";

function LeftResizableBox() {
  const [width, setWidth] = useState(300); // Boshlang'ich width

  const startResize = (e) => {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = width;

    const onMouseMove = (moveEvent) => {
      const diff = startX + moveEvent.clientX; // Chap tomonga tortilyapti
      const newWidth = Math.max(100, startWidth + diff); // Minimum 100px
      setWidth(newWidth);
    };

    const onMouseUp = () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  };

  return (
    <div className="flex">
      {/* Tortiladigan chap border */}

      {/* Kontent qismi */}
      <div
        className="bg-gray-100 p-4 border border-gray-300"
        style={{ width: width }}
      >
        <p>Chapdan tortib kengaytir!</p>
      </div>
      <div
        onMouseDown={startResize}
        className="w-1 cursor-ew-resize bg-blue-500"
      ></div>
    </div>
  );
}

export default LeftResizableBox;
