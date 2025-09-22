import React from "react";
import { Link } from "react-router-dom";

function Sdks() {
  return (
    <main className="flex flex-col min-h-screen">
      <section className="flex-grow max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">SDKs & Libraries</h1>
        <p className="text-gray-600 mb-6">
          Download SDKs and libraries for popular platforms to integrate SoftDef products quickly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* JavaScript SDK */}
          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition">
            <h3 className="font-semibold text-indigo-600 text-lg mb-2">JavaScript SDK</h3>
            <p className="text-gray-600 mb-4">Integrate easily with JavaScript apps.</p>
            <Link
              to="/developers/sdks/javascript-docs"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition inline-block"
            >
              View Docs
            </Link>
          </div>

          {/* Python SDK */}
          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition">
            <h3 className="font-semibold text-indigo-600 text-lg mb-2">Python SDK</h3>
            <p className="text-gray-600 mb-4">For Python-based applications.</p>
            <Link
              to="/developers/sdks/python-docs"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition inline-block"
            >
              View Docs
            </Link>
          </div>

          {/* Java SDK */}
          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition">
            <h3 className="font-semibold text-indigo-600 text-lg mb-2">Java SDK</h3>
            <p className="text-gray-600 mb-4">Integrate with Java apps easily.</p>
            <Link
              to="/developers/sdks/java-docs"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition inline-block"
            >
              View Docs
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Sdks;
