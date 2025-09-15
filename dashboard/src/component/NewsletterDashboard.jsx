import { useState, useEffect } from "react";
import { db } from "../firebase"; // adjust path if needed
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

export default function NewsletterDashboard() {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch subscribers from Firestore
  const fetchSubscribers = async () => {
    setLoading(true);
    setError("");
    try {
      const querySnapshot = await getDocs(collection(db, "subscribers")); // updated collection name
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Sort by newest first
      data.sort((a, b) => {
        if (!a.createdAt || !b.createdAt) return 0;
        return b.createdAt.seconds - a.createdAt.seconds;
      });

      setSubscribers(data);
    } catch (err) {
      console.error("Error fetching subscribers:", err);
      setError("Failed to load subscribers.");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchSubscribers();
  }, []);

  // Delete subscriber
  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "subscribers", id)); // updated collection name
      fetchSubscribers();
    } catch (err) {
      console.error("Error deleting subscriber:", err);
      setError("Failed to delete subscriber.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-bold mb-6">Newsletter Subscribers</h2>

      {loading ? (
        <p>Loading subscribers...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : subscribers.length === 0 ? (
        <p className="text-gray-500">No subscribers yet.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-100 text-left text-gray-600">
                <th className="p-3">Email</th>
                <th className="p-3">Subscribed On</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {subscribers.map((sub) => (
                <tr
                  key={sub.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="p-3">{sub.email}</td>
                  <td className="p-3">
                    {sub.createdAt
                      ? new Date(sub.createdAt.seconds * 1000).toLocaleString()
                      : "N/A"}
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => handleDelete(sub.id)}
                      className="text-red-600 hover:underline text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
