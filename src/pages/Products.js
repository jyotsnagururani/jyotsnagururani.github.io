// src/pages/Products.js
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";

const productsData = [
  // Electronics
  { id: 1, name: "Smartphone X1", price: "₹49,999", category: "Electronics", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80" },
  { id: 2, name: "Wireless Headphones", price: "₹4,999", category: "Electronics", img: "https://images.unsplash.com/photo-1580894894513-f3f5f55673b8?auto=format&fit=crop&w=600&q=80" },
  { id: 3, name: "Smartwatch Pro", price: "₹9,999", category: "Electronics", img: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=600&q=80" },
  { id: 4, name: "Bluetooth Speaker", price: "₹2,499", category: "Electronics", img: "https://images.unsplash.com/photo-1592861957005-6d67c0f0f79f?auto=format&fit=crop&w=600&q=80" },
  { id: 5, name: "Gaming Laptop", price: "₹1,49,999", category: "Electronics", img: "https://images.unsplash.com/photo-1587202372775-fd27ee1ff7d5?auto=format&fit=crop&w=600&q=80" },

  // Furniture
  { id: 6, name: "Wooden Dining Table", price: "₹15,999", category: "Furniture", img: "https://images.unsplash.com/photo-1616628182509-8e5083e6f52b?auto=format&fit=crop&w=600&q=80" },
  { id: 7, name: "Office Chair", price: "₹4,499", category: "Furniture", img: "https://images.unsplash.com/photo-1582582494706-103a5db2c987?auto=format&fit=crop&w=600&q=80" },
  { id: 8, name: "Sofa Set", price: "₹25,999", category: "Furniture", img: "https://images.unsplash.com/photo-1598300055602-3efb44b3d8a1?auto=format&fit=crop&w=600&q=80" },
  { id: 9, name: "Bookshelf", price: "₹7,499", category: "Furniture", img: "https://images.unsplash.com/photo-1603570410657-7f378f03b3a5?auto=format&fit=crop&w=600&q=80" },
  { id: 10, name: "Bed Frame", price: "₹19,999", category: "Furniture", img: "https://images.unsplash.com/photo-1582407947304-cda7de82eb36?auto=format&fit=crop&w=600&q=80" },

  // Fashion
  { id: 11, name: "Men's Jacket", price: "₹3,499", category: "Fashion", img: "https://images.unsplash.com/photo-1521335629791-ce4aec67dd53?auto=format&fit=crop&w=600&q=80" },
  { id: 12, name: "Women's Dress", price: "₹2,999", category: "Fashion", img: "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=600&q=80" },
  { id: 13, name: "Sneakers", price: "₹4,499", category: "Fashion", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80" },
  { id: 14, name: "Handbag", price: "₹3,999", category: "Fashion", img: "https://images.unsplash.com/photo-1514995669114-1e1fa2c54f46?auto=format&fit=crop&w=600&q=80" },
  { id: 15, name: "Sunglasses", price: "₹1,499", category: "Fashion", img: "https://images.unsplash.com/photo-1520975912593-1b1d9271a3d7?auto=format&fit=crop&w=600&q=80" },

  // Appliances
  { id: 16, name: "Microwave Oven", price: "₹6,499", category: "Appliances", img: "https://images.unsplash.com/photo-1606813902734-055f5665d048?auto=format&fit=crop&w=600&q=80" },
  { id: 17, name: "Refrigerator", price: "₹25,999", category: "Appliances", img: "https://images.unsplash.com/photo-1567016432779-0c49f2b8f2cb?auto=format&w=600&q=80" },
  { id: 18, name: "Washing Machine", price: "₹15,499", category: "Appliances", img: "https://images.unsplash.com/photo-1591352679310-44cde8a0d2b0?auto=format&w=600&q=80" },
  { id: 19, name: "Air Conditioner", price: "₹29,999", category: "Appliances", img: "https://images.unsplash.com/photo-1587502536263-4ec36ffca929?auto=format&w=600&q=80" },
  { id: 20, name: "Electric Kettle", price: "₹999", category: "Appliances", img: "https://images.unsplash.com/photo-1596495577886-d920f1e72d73?auto=format&w=600&q=80" },
];

function Products() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get("category") || "";

  const [category, setCategory] = useState(initialCategory);
  const [page, setPage] = useState(1);

  const PAGE_SIZE = 6;
  const filtered = category
    ? productsData.filter((p) => p.category === category)
    : productsData;

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => {
    setCategory(initialCategory);
    setPage(1); // Reset page when category changes
  }, [initialCategory]);

  return (
    <div className="flex max-w-7xl mx-auto px-4 py-6 gap-6">
      <Sidebar
        categories={[...new Set(productsData.map((p) => p.category))]}
        onSelectCategory={setCategory}
      />
      <section className="flex-1">
        <h2 className="text-2xl font-semibold mb-4">
          {category ? category : "All Products"}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="mt-6 flex justify-center">
          <Pagination current={page} total={totalPages} onChange={setPage} />
        </div>
      </section>
    </div>
  );
}

export default Products;
