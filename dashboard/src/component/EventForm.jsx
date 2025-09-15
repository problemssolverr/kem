import React, { useState } from "react";
import { db } from "../firebase"; // ✅ your Firestore config
import { collection, addDoc, serverTimestamp, Timestamp } from "firebase/firestore";

export default function EventForm() {
  const [title, setTitle] = useState("");
  const [tagline, setTagline] = useState("");
  const [date, setDate] = useState(""); // string from <input type="date">
  const [expiryDate, setExpiryDate] = useState(""); // string from <input type="date">
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !tagline || !date || !expiryDate) {
      alert("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);

      await addDoc(collection(db, "events"), {
        title,
        tagline,
        date: Timestamp.fromDate(new Date(date)), // ✅ Convert to Firestore Timestamp
        expiryDate: Timestamp.fromDate(new Date(expiryDate)), // ✅ Convert to Firestore Timestamp
        createdAt: serverTimestamp(),
      });

      setSuccess(true);
      setTitle("");
      setTagline("");
      setDate("");
      setExpiryDate("");

      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      console.error("Error adding event:", err);
      alert("Failed to add event.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6">➕ Add New Event</h2>

      {success && (
        <div className="bg-green-600 text-white px-4 py-2 rounded mb-4">
          🎉 Event added successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Event Title */}
        <div>
          <label className="block font-semibold mb-1">Event Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. KEM FELLOWSHIP"
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        {/* Event Tagline */}
        <div>
          <label className="block font-semibold mb-1">Event Tagline</label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="e.g. WORK ON SELF"
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        {/* Event Date */}
        <div>
          <label className="block font-semibold mb-1">Event Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        {/* Expiry Date */}
        <div>
          <label className="block font-semibold mb-1">Expiry Date</label>
          <input
            type="date"
            value={expiryDate}
            onChange={(e) => setExpiryDate(e.target.value)}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded transition disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Event"}
        </button>
      </form>
    </div>
  );
}
