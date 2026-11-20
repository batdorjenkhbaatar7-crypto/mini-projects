"use client";

import { useState } from "react";

export default function SecretMessage() {
  const [showMessage, setShowMessage] = useState(false);

  return (
    <div className="flex min-h-[230px] flex-col items-center justify-center rounded-2xl bg-white p-6 shadow-md">
      <h3 className="mb-4 text-lg font-bold text-gray-800">🔒 Нууц мессеж</h3>

      <div className="mb-5 text-5xl">🔒</div>

      <button
        onClick={() => setShowMessage(!showMessage)}
        className="rounded-xl bg-purple-600 px-6 py-3 font-bold text-white hover:bg-purple-700"
      >
        {showMessage ? "Нуух" : "Харах"}
      </button>

      {showMessage && (
        <div className="mt-4 w-full rounded-xl bg-purple-100 p-4 text-center text-sm font-bold text-gray-800">
          🎉 Чи useState-ийг ойлголоо!
        </div>
      )}
    </div>
  );
}
