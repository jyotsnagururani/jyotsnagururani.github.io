import React from "react";

function ApiDocs() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">API Documentation</h1>
      <p className="text-gray-600 mb-6">
        Here you will find all the detailed API endpoints, request/response formats, and usage examples.
      </p>

      <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
        <h3 className="font-semibold text-indigo-600 text-lg">GET /products</h3>
        <p className="text-gray-600">
          Fetch all products. Supports filtering by category and price range.
        </p>

        <h3 className="font-semibold text-indigo-600 text-lg">POST /orders</h3>
        <p className="text-gray-600">
          Create a new order. Requires authentication and product details in JSON format.
        </p>

        <h3 className="font-semibold text-indigo-600 text-lg">GET /users/{'{id}'}</h3>
        <p className="text-gray-600">
          Get user details by ID. Requires authentication token in headers.
        </p>
      </div>
    </section>
  );
}

export default ApiDocs;
