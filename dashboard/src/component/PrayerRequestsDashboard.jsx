import { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

export default function PrayerRequestsDashboard() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch prayer requests
  const fetchRequests = async () => {
    setLoading(true);
    setError("");
    try {
      const querySnapshot = await getDocs(collection(db, "prayerRequests"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Sort by newest first
      data.sort((a, b) => {
        if (!a.createdAt || !b.createdAt) return 0;
        return b.createdAt.seconds - a.createdAt.seconds;
      });

      setRequests(data);
    } catch (err) {
      console.error("Error fetching prayer requests:", err);
      setError("Failed to load prayer requests.");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // Delete a prayer request
  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "prayerRequests", id));
      fetchRequests(); // Refresh list
    } catch (err) {
      console.error("Error deleting prayer request:", err);
      setError("Failed to delete prayer request.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Prayer Requests
      </h2>

      {loading ? (
        <p>Loading prayer requests...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : requests.length === 0 ? (
        <p className="text-gray-500">No prayer requests yet.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-100 text-left text-gray-600">
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Prayer Request</th>
                <th className="p-3">Submitted On</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr
                  key={req.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="p-3">{req.name || "Anonymous"}</td>
                  <td className="p-3">{req.email || "N/A"}</td>
                  <td className="p-3">{req.prayer}</td>
                  <td className="p-3">
                    {req.createdAt
                      ? new Date(req.createdAt.seconds * 1000).toLocaleString()
                      : "N/A"}
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => handleDelete(req.id)}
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
