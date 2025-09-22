import React from "react";
import { Link } from "react-router-dom";

function JavaDocs() {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-indigo-600 mb-4">
          Java SDK Documentation
        </h1>
        <p className="text-gray-600 mb-8">
          Integration guide and API references for using SoftDef Java SDK in
          your applications.
        </p>

        {/* Sample Code */}
        <div className="bg-gray-100 p-6 rounded-xl shadow mb-6">
          <h2 className="text-xl font-semibold mb-2">Getting Started</h2>
          <pre className="overflow-x-auto text-sm">
{`import com.softdef.sdk.Client;

Client client = new Client("YOUR_API_KEY");
List<Product> products = client.getProducts();
products.forEach(System.out::println);`}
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

export default JavaDocs;
