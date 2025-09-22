import React from "react";
import { Link } from "react-router-dom";

function PythonDocs() {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-indigo-600 mb-4">
          Python SDK Documentation
        </h1>
        <p className="text-gray-600 mb-8">
          Step-by-step instructions and examples for integrating SoftDef
          products using Python SDK.
        </p>

        {/* Sample Code */}
        <div className="bg-gray-100 p-6 rounded-xl shadow mb-6">
          <h2 className="text-xl font-semibold mb-2">Getting Started</h2>
          <pre className="overflow-x-auto text-sm">
{`from softdef_sdk import Client

client = Client(api_key='YOUR_API_KEY')
products = client.get_products()
print(products)`}
          </pre>
        </div>

        <div className="flex justify-start">
          <Link
            to="/developers/sdks"
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            Back to SDKs
          </Link>
        </div>
      </section>

    </div>
  );
}

export default PythonDocs;
