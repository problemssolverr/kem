// import { useState, useEffect } from "react";
// import { db } from "../firebase";
// import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore";
// import { useNavigate } from "react-router-dom";

// export default function VerseDashboard() {
//   const [newVerse, setNewVerse] = useState("");
//   const [verses, setVerses] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   // ✅ Use consistent collection name (matches Firestore rules: "bibleverses")
//   const versesCollection = collection(db, "bibleverses");

//   // Fetch verses
//   const fetchVerses = async () => {
//     setLoading(true);
//     const querySnapshot = await getDocs(versesCollection);
//     setVerses(querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchVerses();
//   }, []);

//   // Add new verse
//   const handleAddVerse = async () => {
//     if (!newVerse.trim()) return;
//     await addDoc(versesCollection, { text: newVerse });
//     setNewVerse("");
//     await fetchVerses();

//     // ✅ Redirect back to main dashboard after adding
//     navigate("/dashboard");
//   };

//   // Delete verse
//   const handleDeleteVerse = async (id) => {
//     await deleteDoc(doc(db, "bibleverses", id));
//     fetchVerses();
//   };

//   return (
//     <div className="max-w-2xl mx-auto py-10 px-4">
//       <h2 className="text-2xl font-bold mb-4">Bible Verses Dashboard</h2>

//       {/* Add Verse */}
//       <div className="flex gap-2 mb-6">
//         <input
//           type="text"
//           placeholder="Enter Bible verse..."
//           value={newVerse}
//           onChange={(e) => setNewVerse(e.target.value)}
//           className="flex-1 border rounded-lg px-3 py-2"
//         />
//         <button
//           onClick={handleAddVerse}
//           className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
//         >
//           Add
//         </button>
//       </div>

//       {/* List Verses */}
//       {loading ? (
//         <p>Loading verses...</p>
//       ) : verses.length === 0 ? (
//         <p className="text-gray-500">No verses yet. Add one!</p>
//       ) : (
//         <ul className="space-y-2">
//           {verses.map((verse) => (
//             <li
//               key={verse.id}
//               className="flex justify-between items-center bg-gray-100 p-3 rounded-lg"
//             >
//               <span>{verse.text}</span>
//               <button
//                 onClick={() => handleDeleteVerse(verse.id)}
//                 className="text-red-600 hover:underline"
//               >
//                 Delete
//               </button>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }



















import { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function VerseDashboard() {
  const [newText, setNewText] = useState("");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState("bibleverses"); // 🔹 bibleverses | quotes
  const navigate = useNavigate();

  const collectionRef = collection(db, mode);

  // 🔹 Fetch items
  const fetchItems = async () => {
    setLoading(true);
    const querySnapshot = await getDocs(collectionRef);
    setItems(querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    setLoading(false);
  };

  useEffect(() => {
    fetchItems();
    // re-run when mode changes
  }, [mode]);

  // 🔹 Add new item
  const handleAdd = async () => {
    if (!newText.trim()) return;
    await addDoc(collectionRef, { text: newText.trim() });
    setNewText("");
    await fetchItems();
    navigate("/dashboard");
  };

  // 🔹 Delete item
  const handleDelete = async (id) => {
    await deleteDoc(doc(db, mode, id));
    fetchItems();
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-bold mb-6">Content Dashboard</h2>

      {/* 🔹 Mode Switcher */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setMode("bibleverses")}
          className={`px-4 py-2 rounded-lg ${
            mode === "bibleverses"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Bible Verses
        </button>
        <button
          onClick={() => setMode("quotes")}
          className={`px-4 py-2 rounded-lg ${
            mode === "quotes"
              ? "bg-purple-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Motivational Quotes
        </button>
      </div>

      {/* Add Form */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder={`Enter ${mode === "bibleverses" ? "Bible verse" : "quote"}...`}
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          className="flex-1 border rounded-lg px-3 py-2"
        />
        <button
          onClick={handleAdd}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          Add
        </button>
      </div>

      {/* List Items */}
      {loading ? (
        <p>Loading {mode}...</p>
      ) : items.length === 0 ? (
        <p className="text-gray-500">
          No {mode === "bibleverses" ? "verses" : "quotes"} yet. Add one!
        </p>
      ) : (
        <ul className="space-y-2">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex justify-between items-center bg-gray-100 p-3 rounded-lg"
            >
              <span>{item.text}</span>
              <button
                onClick={() => handleDelete(item.id)}
                className="text-red-600 hover:underline"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
