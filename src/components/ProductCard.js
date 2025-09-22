import React from "react";
import Rating from "./Rating"; // optional, will render empty if no rating
import Badge from "./Badge";   // optional, can remove if not needed

function ProductCard({ product }) {
  if (!product) return null; // safety check

  return (
    <div className="border rounded-lg p-4 bg-white shadow hover:shadow-lg transition">
      <img
        src={product.img}  // corrected
        alt={product.name}
        className="w-full h-40 object-cover rounded mb-3"
      />
      <h3 className="text-lg font-semibold">{product.name}</h3>
      <p className="text-sm text-gray-600">{product.category}</p>
      <div className="flex items-center justify-between mt-2">
        <span className="font-bold text-indigo-600">{product.price}</span>
        {product.colors && product.colors.length > 0 && (
          <Badge>{product.colors[0]}</Badge>
        )}
      </div>
      {product.rating && (
        <div className="mt-2">
          <Rating value={product.rating} />
        </div>
      )}
    </div>
  );
}

export default ProductCard;
