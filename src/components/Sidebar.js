import React from "react";

function Sidebar({ categories, onSelectCategory }) {
  return (
    <div className="bg-gray-50 border-r p-4 w-64 hidden md:block">
      <h3 className="font-semibold mb-3">Categories</h3>
      <ul className="space-y-2">
        {categories.map((c) => (
          <li key={c}>
            <button
              className="text-gray-700 hover:text-indigo-600"
              onClick={() => onSelectCategory(c)}
            >
              {c}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
