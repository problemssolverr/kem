import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage, auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";

export default function TestimoniesForm() {
  const [testimonies, setTestimonies] = useState([]);
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [user, setUser] = useState(null);

  const ADMINS = [
    "bssBaCT72pd7Vfgb7Au1MbikfL03",
    "anotherAdminUID123",
    "yetAnotherAdminUID456",
  ];

  const isAdmin = user && ADMINS.includes(user.uid);

  // ✅ Get current user
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  // ✅ Fetch testimonies
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "testimonies"), (snap) => {
      setTestimonies(
        snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }))
      );
    });
    return () => unsub();
  }, []);

  // ✅ Upload testimony
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text) return alert("Please enter a testimony");

    let imageUrl = "";
    if (file) {
      const fileRef = ref(storage, `testimonies/${Date.now()}_${file.name}`);
      await uploadBytes(fileRef, file);
      imageUrl = await getDownloadURL(fileRef);
    }

    await addDoc(collection(db, "testimonies"), {
      text,
      imageUrl,
      date: serverTimestamp(), // ✅ Use Firestore timestamp for date
    });

    setText("");
    setFile(null);
  };

  // ✅ Delete testimony
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this testimony?")) return;
    await deleteDoc(doc(db, "testimonies", id));
  };

  if (!isAdmin) {
    return (
      <div className="p-6 text-center text-red-600">
        ❌ You don’t have permission to manage testimonies
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Manage Testimonies</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-3 mb-6">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter testimony"
          className="w-full border p-2 rounded"
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
          className="w-full"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Testimony
        </button>
      </form>

      {/* List */}
      <div className="space-y-4">
        {testimonies.map((t) => (
          <div
            key={t.id}
            className="p-4 border rounded flex items-center gap-4 bg-gray-50"
          >
            {t.imageUrl && (
              <img
                src={t.imageUrl}
                alt="testimony"
                className="w-16 h-16 object-cover rounded"
              />
            )}
            <div className="flex-1">
              <p className="text-gray-700">{t.text}</p>
              <span className="text-xs text-gray-500">
                {t.date?.toDate
                  ? new Date(t.date.toDate()).toLocaleDateString()
                  : "No date"}
              </span>
            </div>
            <button
              onClick={() => handleDelete(t.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              🗑 Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
