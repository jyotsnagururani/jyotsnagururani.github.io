import React from "react";

function Badge({ children, color = "bg-gray-200 text-gray-700" }) {
  return (
    <span className={`px-2 py-1 rounded text-xs font-medium ${color}`}>
      {children}
    </span>
  );
}

export default Badge;
