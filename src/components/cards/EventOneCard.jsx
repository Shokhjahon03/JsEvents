import React, { useState } from "react";

const EventOneCard = () => {
  const [count, setcount] = useState(0);
  return (
    <>
      <div className="parallelogram relative">
        <p className="font-semibold bg-gradient-to-r from-yellow-400 to-blue-400 bg-clip-text text-transparent">
          {"<click />"}
        </p>
        <p>''Element ustiga bosish''</p>
        <button
          onClick={() => setcount(count + 1)}
          className="border p-1.5 rounded-2xl border-cyan-950 cursor-pointer"
        >
          Click me
        </button>
        <p> {`${count == 0 ? "" : `Element bosildi ${count} martta`}`}</p>
        <div className=" absolute right-0 bottom-0">
          <button className="text-[50px] cursor-pointer font-semibold bg-gradient-to-r from-yellow-400 to-blue-400 bg-clip-text text-transparent">
            <i className="bx bx-redo"></i>
          </button>
        </div>
      </div>
    </>
  );
};

export default EventOneCard;
