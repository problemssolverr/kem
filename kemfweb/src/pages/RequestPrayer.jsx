import React, { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPrayingHands,
} from "react-icons/fa";
import { db } from "../firebase/firebase"; // Firestore instance
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const RequestPrayer = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [prayerRequest, setPrayerRequest] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handlePrayerSubmit = async (e) => {
    e.preventDefault();
    if (!prayerRequest || !name || !email) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      // Save to Firestore
      await addDoc(collection(db, "prayerRequests"), {
        name: name.trim(),
        email: email.trim(),
        prayer: prayerRequest.trim(),
        createdAt: serverTimestamp(),
      });

      setSubmitted(true);
      setName("");
      setEmail("");
      setPrayerRequest("");

      setTimeout(() => setSubmitted(false), 500); // hide message after 1 min
    } catch (error) {
      console.error("Error saving prayer request:", error);
      alert("Failed to send prayer request. Please try again.");
    }
  };

  return (
    <div className="bg-gray-50 text-gray-800">

      {/* Hero Section */}
      <section className="relative w-full h-64 md:h-96">
        <img
          src="/pr.jpg" // replace with your hero image path
          alt="Prayer Hero"
          className="absolute w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-6">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Pray 🙏  Until your Answers Come
          </h1>
          <p className="text-white max-w-2xl">
            Share your prayers with us and let our community uplift you in prayer. All requests are confidential.
          </p>
        </div>
      </section>

      {/* Prayer Request Form */}
      <section className="py-12 bg-gray-900">
        <div className="mt-8 max-w-3xl mx-auto px-6 bg-gray-800 text-gray-200 p-6 rounded-lg shadow-lg">
          {!submitted ? (
            <form onSubmit={handlePrayerSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 rounded-md bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 rounded-md bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
              <textarea
                placeholder="Enter your prayer request..."
                value={prayerRequest}
                onChange={(e) => setPrayerRequest(e.target.value)}
                className="w-full px-4 py-2 rounded-md bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 h-32"
                required
              />
              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-md shadow transition"
              >
                Submit Prayer Request
              </button>
            </form>
          ) : (
            <div className="bg-green-600 text-white text-center px-6 py-4 rounded-md font-semibold animate-fade-in">
              🙏 Thank you! Your prayer request has been received.
            </div>
          )}
        </div>
      </section>

      {/* Contact Info Section */}
     <section className="py-12 bg-gray-800">
  <h2 className="bg-purple-700 text-white text-2xl font-bold px-6 py-3 rounded-lg mx-auto text-center w-fit">
    Contact Us
  </h2>

  <div className="mt-8 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 text-gray-200">
    {/* Address */}
    <div className="flex flex-col items-center bg-gray-900 p-8 rounded-lg shadow-md min-h-[200px] w-full">
      <FaMapMarkerAlt className="text-purple-400 text-4xl mb-4" />
      <h3 className="font-semibold text-lg">Address</h3>
      <p className="text-center text-sm break-words mt-3 w-full">
        Kingdom Expansion Movement
      </p>
    </div>

    {/* Phone */}
    <div className="flex flex-col items-center bg-gray-900 p-8 rounded-lg shadow-md min-h-[200px] w-full">
      <FaPhoneAlt className="text-purple-400 text-4xl mb-4" />
      <h3 className="font-semibold text-lg">Phone</h3>
      <p className="text-center text-sm break-words mt-3 w-full">
        +234 703 866 9369
      </p>
    </div>

    {/* Email */}
    <div className="flex flex-col items-center bg-gray-900 p-8 rounded-lg shadow-md min-h-[200px] w-full">
      <FaEnvelope className="text-purple-400 text-4xl mb-4" />
      <h3 className="font-semibold text-lg">Email</h3>
      <p className="text-center text-sm break-words mt-3 w-full">
        kingdomexpansionmovement2023@gmail.com
      </p>
    </div>
  </div>
</section>


    </div>
  );
};

export default RequestPrayer;
