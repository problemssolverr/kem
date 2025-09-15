import React, { useState } from "react";

const SupportUs = () => {
  const [amount, setAmount] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    // For now, just show success message
    setSubmitted(true);
    setAmount("");

    // Hide message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000);

    // TODO: Integrate payment gateway (Stripe, PayPal, etc.)
  };

  return (
    <div className="bg-gray-50 text-gray-800">

      {/* Hero Section */}
      <section className="relative w-full h-64 md:h-96">
        <img
          src="/support-hero.jpg" // Replace with your hero image
          alt="Support Ministry Hero"
          className="absolute w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-6">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            🙏 Support Our Ministry
          </h1>
          <p className="text-white max-w-2xl">
            Your generosity helps us expand God’s kingdom through outreach, teaching, and community projects.
          </p>
        </div>
      </section>

      {/* Descriptive Section */}
      <section className="py-12 bg-gray-100">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Why Support Us?</h2>
          <p className="text-gray-700 mb-6">
            Kingdom Expansion Movement relies on the support of friends and partners to continue spreading the gospel, organizing community events, and providing resources for spiritual growth. Your donation, big or small, makes a real difference.
          </p>
        </div>

        {/* Donation Form */}
        <div className="mt-8 max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
          {!submitted ? (
            <form onSubmit={handleSupportSubmit} className="space-y-4">
              <label className="block text-gray-700 font-semibold">
                Donation Amount (NGN)
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-md shadow transition"
              >
                Support Ministry
              </button>
            </form>
          ) : (
            <div className="bg-green-600 text-white text-center px-6 py-4 rounded-md font-semibold">
              🙏 Thank you! Your support means a lot to us.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default SupportUs;
