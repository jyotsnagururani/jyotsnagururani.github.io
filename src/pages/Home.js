import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("user"));
    setUser(loggedInUser);
  }, []);

  const categories = [
    {
      title: "Electronics",
      img: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Furniture",
      img: "https://images.unsplash.com/photo-1616628182509-8e5083e6f52b?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Fashion",
      img: "https://images.unsplash.com/photo-1521335629791-ce4aec67dd53?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Appliances",
      img: "https://images.unsplash.com/photo-1606813902734-055f5665d048?auto=format&fit=crop&w=600&q=80",
    },
  ];

  function handleSubscribe(e) {
    e.preventDefault();
    if (email.trim() === "") return;

    // LocalStorage me save karna (optional)
    localStorage.setItem("subscriber", email);

    // Success message dikhana
    setSubscribed(true);
    setEmail("");

    // 3 sec baad message hide kar do
    setTimeout(() => setSubscribed(false), 3000);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
              Discover <span className="text-indigo-600">SoftDef</span> Products
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Smart solutions for everyday needs. Shop, connect, and grow with us.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition"
              >
                Shop Now
              </Link>
              {!user && (
                <Link
                  to="/signup"
                  className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-lg font-medium hover:bg-indigo-50 transition"
                >
                  Register
                </Link>
              )}
              {user && (
                <span className="px-6 py-3 rounded-lg font-medium text-gray-800 bg-gray-200">
                  Welcome, {user.name}!
                </span>
              )}
            </div>
          </div>
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1606813902734-055f5665d048?auto=format&fit=crop&w=800&q=80"
              alt="SoftDef Products"
              className="rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-800 text-center">
          Shop by Category
        </h2>
        <p className="text-gray-600 text-center mt-2">
          Browse products by category
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition group"
            >
              <img
                src={cat.img}
                alt={cat.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition"
              />
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold text-gray-800">
                  {cat.title}
                </h3>
                <Link
                  to={`/products?category=${cat.title}`}
                  className="mt-3 inline-block px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                >
                  Explore
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800">
            What Our Customers Say
          </h2>
          <div className="mt-10 grid md:grid-cols-3 gap-8">
            {[
              { name: "Aarav", feedback: "Amazing products and fast delivery!" },
              {
                name: "Meera",
                feedback: "Customer support is excellent. Highly recommended.",
              },
              { name: "Rohit", feedback: "Great quality at affordable prices." },
            ].map((review, i) => (
              <div
                key={i}
                className="p-6 bg-white rounded-xl shadow hover:shadow-md transition"
              >
                <p className="text-gray-600 italic">"{review.feedback}"</p>
                <h3 className="mt-4 font-semibold text-indigo-600">
                  - {review.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call-to-Action Banner */}
      <section className="bg-indigo-600 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center text-white">
          <h2 className="text-3xl font-bold">Ready to explore more?</h2>
          <p className="mt-2 text-lg">
            Check out our full range of products today!
          </p>
          <Link
            to="/products"
            className="mt-6 inline-block bg-white text-indigo-600 font-medium px-6 py-3 rounded-lg hover:bg-gray-100 transition"
          >
            Browse Products
          </Link>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800">Stay Updated</h2>
        <p className="text-gray-600 mt-2">
          Subscribe to our newsletter for latest updates and offers
        </p>
        <form
          onSubmit={handleSubscribe}
          className="mt-6 flex flex-col sm:flex-row justify-center gap-3"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="px-4 py-2 w-72 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Subscribe
          </button>
        </form>

        {subscribed && (
          <p className="mt-4 text-green-600 font-medium">
            ✅ Subscribed Successfully!
          </p>
        )}
      </section>
    </div>
  );
}

export default Home;
