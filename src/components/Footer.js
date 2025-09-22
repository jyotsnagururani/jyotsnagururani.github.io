import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-100 border-t mt-8">
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-600">© 2025 SoftDef. All rights reserved.</p>
        <nav className="flex gap-4 text-sm text-gray-600">
          <a href="/products">Products</a>
          <a href="/developers">Developers</a>
          <a href="/contact">Contact</a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
