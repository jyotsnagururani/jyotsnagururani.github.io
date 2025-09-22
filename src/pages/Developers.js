// Developers.js
import React from "react";
import { Link } from "react-router-dom";

function Developers() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900">Developers Hub</h1>
        <p className="mt-4 text-gray-600 text-lg">
          Explore APIs, SDKs, documentation, and resources to integrate SoftDef products seamlessly.
        </p>
      </div>

      {/* Hero Image */}
      <div className="flex justify-center mb-12">
        <img
          src="https://images.unsplash.com/photo-1581091215363-8b2768c2f204?auto=format&fit=crop&w=800&q=80"
          alt="Developers working"
          className="rounded-2xl shadow-lg w-full max-w-4xl"
        />
      </div>

      {/* Developer Resources */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* API Documentation Card */}
        <Link
          to="/developers/api-docs"
          className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition block"
        >
          <h3 className="text-xl font-semibold text-indigo-600 mb-2">API Documentation</h3>
          <p className="text-gray-600 mb-4">
            Detailed guides and references for all our APIs to help you integrate quickly.
          </p>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
            View Docs
          </button>
        </Link>

        {/* SDKs Card */}
        <Link
          to="/developers/sdks"
          className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition block"
        >
          <h3 className="text-xl font-semibold text-indigo-600 mb-2">SDKs & Libraries</h3>
          <p className="text-gray-600 mb-4">
            Download SDKs for popular languages and platforms to get started faster.
          </p>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
            Download SDK
          </button>
        </Link>

        {/* Tutorials & Examples Card */}
        <Link
          to="/developers/tutorials"
          className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition block"
        >
          <h3 className="text-xl font-semibold text-indigo-600 mb-2">Tutorials & Examples</h3>
          <p className="text-gray-600 mb-4">
            Step-by-step tutorials, sample code, and example projects for easy integration.
          </p>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
            Explore Tutorials
          </button>
        </Link>
      </div>

      {/* Call to Action */}
      <div className="mt-16 bg-indigo-50 rounded-xl p-10 text-center">
        <h2 className="text-2xl font-bold text-gray-900">
          Ready to start integrating?
        </h2>
        <p className="mt-2 text-gray-600">
          Join our developer community and start building amazing experiences today.
        </p>
        <Link
          to="/signup"
          className="mt-4 inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
        >
          Join Now
        </Link>
      </div>
    </section>
  );
}

export default Developers;
