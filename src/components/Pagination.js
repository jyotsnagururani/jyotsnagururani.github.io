import React from "react";

function Pagination({ current, total, onChange }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          className={`px-3 py-1 rounded border ${
            current === i + 1 ? "bg-indigo-600 text-white" : "bg-white"
          }`}
          onClick={() => onChange(i + 1)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}

export default Pagination;
