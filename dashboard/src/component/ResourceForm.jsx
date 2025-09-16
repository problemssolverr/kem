// import React, { useState } from "react";
// import { db, auth, storage } from "../firebase";
// import { addDoc, collection, serverTimestamp } from "firebase/firestore";
// import { useAuthState } from "react-firebase-hooks/auth";
// import { useNavigate } from "react-router-dom";
// import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

// export default function ResourceForm() {
//   const [user] = useAuthState(auth);
//   const navigate = useNavigate();

//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [content, setContent] = useState("");
//   const [imageFile, setImageFile] = useState(null);
//   const [audioFile, setAudioFile] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!user) return alert("You must be signed in to add sermons.");
//     if (!imageFile) return alert("Please upload a cover image.");

//     try {
//       setLoading(true);

//       // ✅ Upload image
//       const imgRef = ref(storage, `sermons/images/${Date.now()}-${imageFile.name}`);
//       await uploadBytes(imgRef, imageFile);
//       const imageUrl = await getDownloadURL(imgRef);

//       // ✅ Upload audio if provided
//       let audioUrl = null;
//       if (audioFile) {
//         const audioRef = ref(storage, `sermons/audio/${Date.now()}-${audioFile.name}`);
//         await uploadBytes(audioRef, audioFile);
//         audioUrl = await getDownloadURL(audioRef);
//       }

//       // ✅ Save sermon in Firestore
//       await addDoc(collection(db, "sermons"), {
//         title,
//         description,
//         content,
//         image: imageUrl,
//         audio: audioUrl, // null if not uploaded
//         createdAt: serverTimestamp(), // use Firestore server time
//         createdBy: user.uid,
//       });

//       alert("✅ Sermon added successfully!");
//       navigate("/dashboard");
//     } catch (error) {
//       console.error("❌ Error uploading sermon:", error);
//       alert("❌ Error uploading sermon: " + error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (!user) {
//     navigate("/signin");
//     return null;
//   }

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-50">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg"
//       >
//         <h2 className="text-2xl font-bold text-[#0B3D91] mb-6">
//           Add New Sermon
//         </h2>

//         <input
//           type="text"
//           placeholder="Sermon Title"
//           className="w-full border rounded-lg px-4 py-2 mb-4"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           required
//         />

//         <textarea
//           placeholder="Short Description"
//           className="w-full border rounded-lg px-4 py-2 mb-4"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           required
//         />

//         <textarea
//           placeholder="Full Content"
//           className="w-full border rounded-lg px-4 py-2 mb-4"
//           rows="6"
//           value={content}
//           onChange={(e) => setContent(e.target.value)}
//           required
//         />

//         <input
//           type="file"
//           accept="image/*"
//           className="w-full border rounded-lg px-4 py-2 mb-4"
//           onChange={(e) => setImageFile(e.target.files[0])}
//           required
//         />

//         <input
//           type="file"
//           accept="audio/*"
//           className="w-full border rounded-lg px-4 py-2 mb-2"
//           onChange={(e) => setAudioFile(e.target.files[0])}
//         />
//         <p className="text-sm text-gray-500 mb-4">🎵 Audio upload is optional</p>

//         <button
//           type="submit"
//           disabled={loading}
//           className={`w-full ${
//             loading ? "bg-gray-400" : "bg-[#C62828] hover:bg-[#8B1A1A]"
//           } text-white py-2 rounded-lg font-semibold transition`}
//         >
//           {loading ? "Uploading..." : "Add Sermon"}
//         </button>
//       </form>
//     </div>
//   );
// }









import React, { useState } from "react";
import { db, auth, storage } from "../firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useAuthState } from "react-firebase-hooks/auth";
import { useNavigate } from "react-router-dom";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function ResourceForm() {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [audioFile, setAudioFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert("You must be signed in to add resources.");
    if (!imageFile) return alert("Please upload a cover image.");

    try {
      setLoading(true);

      // ✅ Upload image
      const imgRef = ref(storage, `resources/images/${Date.now()}-${imageFile.name}`);
      await uploadBytes(imgRef, imageFile);
      const imageUrl = await getDownloadURL(imgRef);

      // ✅ Upload audio if provided
      let audioUrl = null;
      if (audioFile) {
        const audioRef = ref(storage, `resources/audio/${Date.now()}-${audioFile.name}`);
        await uploadBytes(audioRef, audioFile);
        audioUrl = await getDownloadURL(audioRef);
      }

      // ✅ Save resource in Firestore
      await addDoc(collection(db, "resources"), {
        title,
        description,
        content,
        image: imageUrl,
        audio: audioUrl, // null if not uploaded
        createdAt: serverTimestamp(), // use Firestore server time
        createdBy: user.uid,
      });

      alert("✅ Resource added successfully!");
      navigate("/dashboard");
    } catch (error) {
      console.error("❌ Error uploading resource:", error);
      alert("❌ Error uploading resource: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    navigate("/signin");
    return null;
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg"
      >
        <h2 className="text-2xl font-bold text-[#0B3D91] mb-6">
          Add New Resource
        </h2>

        <input
          type="text"
          placeholder="Resource Title"
          className="w-full border rounded-lg px-4 py-2 mb-4"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Short Description"
          className="w-full border rounded-lg px-4 py-2 mb-4"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <textarea
          placeholder="Full Content"
          className="w-full border rounded-lg px-4 py-2 mb-4"
          rows="6"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        <input
          type="file"
          accept="image/*"
          className="w-full border rounded-lg px-4 py-2 mb-4"
          onChange={(e) => setImageFile(e.target.files[0])}
          required
        />

        <input
          type="file"
          accept="audio/*"
          className="w-full border rounded-lg px-4 py-2 mb-2"
          onChange={(e) => setAudioFile(e.target.files[0])}
        />
        <p className="text-sm text-gray-500 mb-4">🎵 Audio upload is optional</p>

        <button
          type="submit"
          disabled={loading}
          className={`w-full ${
            loading ? "bg-gray-400" : "bg-[#C62828] hover:bg-[#8B1A1A]"
          } text-white py-2 rounded-lg font-semibold transition`}
        >
          {loading ? "Uploading..." : "Add Resource"}
        </button>
      </form>
    </div>
  );
}
