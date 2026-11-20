"use client";

import { useState } from "react";

export default function Light() {
  const [light, setLight] = useState(false);

  return (
    <div
      className={`flex min-h-[230px] flex-col items-center justify-center rounded-2xl p-6 shadow-md transition-colors duration-300 ${
        light ? "bg-yellow-100 text-gray-900" : "bg-slate-800 text-white"
      }`}
    >
      <h3 className="mb-4 text-lg font-bold">💡 Гэрэл</h3>

      <div className="mb-5 text-5xl">{light ? "💡" : "🌑"}</div>

      <button
        onClick={() => setLight(!light)}
        className="rounded-xl bg-yellow-400 px-6 py-3 font-bold text-black hover:bg-yellow-500"
      >
        {light ? "Унтраах" : "Асаах"}
      </button>
    </div>
  );
}
