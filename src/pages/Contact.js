import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    // Redirect after 3 seconds
    setTimeout(() => {
      navigate("/my-project");
    }, 3000);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-800">Contact Us</h1>
        <p className="mt-3 text-lg text-gray-600">
          We'd love to hear from you! Please fill out the form below and we'll get back to you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div className="bg-gray-100 rounded-2xl p-8 shadow-md">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Get in Touch</h2>
          <p className="text-gray-600 mb-6">
            Have questions about our products or services? Reach out to us directly:
          </p>

          <ul className="space-y-4 text-gray-700">
            <li>
              <span className="font-semibold">📧 Email:</span> support@softdef.com
            </li>
            <li>
              <span className="font-semibold">📞 Phone:</span> +91 9876543210
            </li>
            <li>
              <span className="font-semibold">📍 Address:</span> 123 Tech Street, Bengaluru, India
            </li>
          </ul>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl p-8 shadow-md"
        >
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Send us a Message
          </h2>

          {submitted ? (
            <div className="p-4 mb-6 text-green-800 bg-green-100 rounded-lg text-center">
              ✅ Form Submitted Successfully! Redirecting to Home...
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="mt-6">
                <input
                  type="tel"
                  placeholder="Your Phone"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="mt-6">
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="mt-6">
                <textarea
                  rows="4"
                  placeholder="Your Message / Review"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="mt-6 w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition duration-300"
              >
                Send Message
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
