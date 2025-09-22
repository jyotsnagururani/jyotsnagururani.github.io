import React from "react";

function FilterPanel({ categories, onSelectCategory }) {
  return (
    <aside className="bg-white border rounded p-4">
      <h2 className="font-semibold mb-3">Filter by Category</h2>
      <ul className="space-y-2">
        {categories.map((c) => (
          <li key={c}>
            <button
              className="text-sm text-gray-700 hover:text-indigo-600"
              onClick={() => onSelectCategory(c)}
            >
              {c}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default FilterPanel;
