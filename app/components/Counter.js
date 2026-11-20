"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex min-h-[230px] flex-col items-center justify-center rounded-2xl bg-white p-6 shadow-md">
      <h3 className="mb-5 text-lg font-bold text-gray-800">🔢 Тоолуур</h3>

      <h1 className="mb-5 text-5xl font-bold text-slate-900">{count}</h1>

      <div className="flex gap-3">
        <button
          onClick={() => setCount(count - 1)}
          className="h-11 w-11 rounded-full bg-slate-900 text-xl font-bold text-white hover:bg-slate-700"
        >
          −
        </button>

        <button
          onClick={() => setCount(count + 1)}
          className="h-11 w-11 rounded-full bg-slate-900 text-xl font-bold text-white hover:bg-slate-700"
        >
          +
        </button>
      </div>
    </div>
  );
}
