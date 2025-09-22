import React from "react";

function Tutorials() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">Tutorials & Examples</h1>
      <p className="text-gray-600 mb-6">
        Step-by-step guides and example projects to help you integrate SoftDef products quickly.
      </p>

      <ul className="space-y-4">
        <li className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition">
          <h3 className="font-semibold text-indigo-600 text-lg mb-1">Building a Shopping Cart</h3>
          <p className="text-gray-600">Learn how to integrate SoftDef products into a shopping cart app.</p>
        </li>
        <li className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition">
          <h3 className="font-semibold text-indigo-600 text-lg mb-1">User Authentication</h3>
          <p className="text-gray-600">Implement login, registration, and session management for your app.</p>
        </li>
        <li className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition">
          <h3 className="font-semibold text-indigo-600 text-lg mb-1">Processing Payments</h3>
          <p className="text-gray-600">Integrate payment gateways and handle transactions securely.</p>
        </li>
      </ul>
    </section>
  );
}

export default Tutorials;
