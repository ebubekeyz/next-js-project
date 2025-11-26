"use client";

import React, { useState } from "react";

const Count = () => {
  const [count, setCount] = useState(0);
  return (
    <div className="flex flex-col items-center w-[100px]">
      <p className="text-5xl font-bold">{count}</p>
      <button
        onClick={() => setCount(count + 1)}
        className="bg-blue-500 rounded px-4 py-2 mt-4"
      >
        Increment
      </button>
      <button
        onClick={() => {
          if (count === 0) {
            setCount(0);
          } else {
            setCount(count - 1);
          }
        }}
        className="bg-blue-500 rounded px-4 py-2 mt-4"
      >
        Decrease
      </button>
    </div>
  );
};

export default Count;
