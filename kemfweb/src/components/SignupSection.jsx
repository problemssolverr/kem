// SignupSection.jsx
import React, { useState } from "react";
import { HiOutlineMail, HiOutlinePaperAirplane } from "react-icons/hi";
import { db } from "../firebase/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const SignupSection = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      alert("Please enter a valid email.");
      return;
    }

    try {
      setLoading(true);
      await addDoc(collection(db, "subscribers"), {
        email: email.trim(),
        createdAt: serverTimestamp(),
      });

      setSubmitted(true);
      setEmail("");
    } catch (error) {
      console.error("Error saving subscription:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative w-full mb-7 py-20 bg-gray-900 text-white">
      <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
          ✉️ Join Our Mailing List
        </h2>
        <p className="max-w-xl mb-8 text-gray-300">
          Subscribe to receive weekly sermons, study guides, and uplifting
          resources directly in your inbox.
        </p>

        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-md items-center bg-white/10 backdrop-blur-md rounded-full p-2"
          >
            <HiOutlineMail className="text-blue-400 ml-3 w-5 h-5" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-grow bg-transparent border-none focus:outline-none px-3 text-white placeholder-gray-400"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 transition px-5 py-2 rounded-full flex items-center text-white disabled:opacity-50"
            >
              <HiOutlinePaperAirplane className="w-4 h-4 mr-2" />
              {loading ? "Submitting..." : "Sign Up"}
            </button>
          </form>
        ) : (
          <div className="bg-green-600 text-white px-6 py-3 rounded-full font-semibold">
            🎉 Thank you for subscribing!
          </div>
        )}
      </div>
    </section>
  );
};

export default SignupSection;
