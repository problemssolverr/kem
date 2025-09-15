// // // src/ChatPage.jsx
// // import { useEffect, useState, useRef } from "react";
// // import {
// //   collection,
// //   addDoc,
// //   onSnapshot,
// //   serverTimestamp,
// //   updateDoc,
// //   doc,
// //   deleteDoc,
// // } from "firebase/firestore";
// // import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
// // import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
// // import {
// //   ref as rtdbRef,
// //   onDisconnect,
// //   set,
// //   serverTimestamp as rtdbServerTimestamp,
// //   onValue,
// //   remove,
// // } from "firebase/database";
// // import { db, storage, auth, provider, rtdb } from "../firebase/firebase";
// // import { Link } from "react-router-dom";

// // export default function ChatPage() {
// //   const [messages, setMessages] = useState([]);
// //   const [input, setInput] = useState("");
// //   const [recording, setRecording] = useState(false);
// //   const [editingId, setEditingId] = useState(null);
// //   const [user, setUser] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const [onlineUsers, setOnlineUsers] = useState([]);
// //   const [typingUsers, setTypingUsers] = useState([]);
// //   const [openMenuId, setOpenMenuId] = useState(null); // which msg menu is open
// //   const [openEmojiId, setOpenEmojiId] = useState(null); // which msg emoji menu is open
// //   const mediaRecorderRef = useRef(null);
// //   const chunksRef = useRef([]);
// //   const bottomRef = useRef(null);

// //   // 🔹 Auth listener
// //   useEffect(() => {
// //     const unsub = onAuthStateChanged(auth, (currentUser) => {
// //       setUser(currentUser);
// //       setLoading(false);
// //     });
// //     return () => unsub();
// //   }, []);

// //   // 🔹 Login / Logout
// //   const login = async () => {
// //     await signInWithPopup(auth, provider);
// //   };
// //   const logout = async () => {
// //     if (user) await remove(rtdbRef(rtdb, `typing/${user.uid}`));
// //     await signOut(auth);
// //   };

// //   // 🔹 Presence tracking
// //   useEffect(() => {
// //     if (!user) return;
// //     const userStatusRef = rtdbRef(rtdb, `status/${user.uid}`);
// //     set(userStatusRef, {
// //       state: "online",
// //       name: user.displayName,
// //       photo: user.photoURL,
// //       last_changed: rtdbServerTimestamp(),
// //     });
// //     onDisconnect(userStatusRef).set({
// //       state: "offline",
// //       name: user.displayName,
// //       photo: user.photoURL,
// //       last_changed: rtdbServerTimestamp(),
// //     });
// //   }, [user]);

// //   // 🔹 Load online users
// //   useEffect(() => {
// //     const statusRef = rtdbRef(rtdb, "status");
// //     return onValue(statusRef, (snapshot) => {
// //       const val = snapshot.val() || {};
// //       const active = Object.values(val).filter((u) => u.state === "online");
// //       setOnlineUsers(active);
// //     });
// //   }, []);

// //   // 🔹 Messages
// //   useEffect(() => {
// //     const unsub = onSnapshot(collection(db, "messages"), (snapshot) => {
// //       setMessages(
// //         snapshot.docs
// //           .map((doc) => ({ id: doc.id, ...doc.data() }))
// //           .sort((a, b) => a.timestamp?.toMillis() - b.timestamp?.toMillis())
// //       );
// //     });
// //     return () => unsub();
// //   }, []);

// //   useEffect(() => {
// //     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
// //   }, [messages]);

// //   // 🔹 Typing
// //   useEffect(() => {
// //     const typingRef = rtdbRef(rtdb, "typing");
// //     return onValue(typingRef, (snapshot) => {
// //       const val = snapshot.val() || {};
// //       const activeTyping = Object.values(val).filter(
// //         (t) => t.isTyping && user && t.uid !== user.uid
// //       );
// //       setTypingUsers(activeTyping);
// //     });
// //   }, [user]);

// //   // 🔹 Send / Edit text
// //   const sendText = async () => {
// //     if (!input.trim() || !user) return;

// //     if (editingId) {
// //       await updateDoc(doc(db, "messages", editingId), { text: input });
// //       setEditingId(null);
// //     } else {
// //       await addDoc(collection(db, "messages"), {
// //         type: "text",
// //         text: input,
// //         userId: user.uid,
// //         userName: user.displayName,
// //         userPhoto: user.photoURL,
// //         timestamp: serverTimestamp(),
// //         reactions: {},
// //       });
// //     }

// //     setInput("");
// //     await remove(rtdbRef(rtdb, `typing/${user.uid}`));
// //   };

// //   // 🔹 Delete message
// //   const deleteMessage = async (msg) => {
// //     if (msg.userId !== user?.uid) return;

// //     if (msg.type === "audio" && msg.audioUrl) {
// //       try {
// //         const fileRef = ref(storage, msg.audioUrl);
// //         await deleteObject(fileRef);
// //       } catch (err) {
// //         console.warn("⚠️ Could not delete audio file:", err.message);
// //       }
// //     }
// //     await deleteDoc(doc(db, "messages", msg.id));
// //   };

// //   // 🔹 Recording
// //   const startRecording = async () => {
// //     const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
// //     mediaRecorderRef.current = new MediaRecorder(stream);
// //     mediaRecorderRef.current.ondataavailable = (e) =>
// //       chunksRef.current.push(e.data);

// //     mediaRecorderRef.current.onstop = async () => {
// //       const blob = new Blob(chunksRef.current, { type: "audio/webm" });
// //       chunksRef.current = [];

// //       const audioRef = ref(storage, `audio/${user.uid}_${Date.now()}.webm`);
// //       await uploadBytes(audioRef, blob);
// //       const url = await getDownloadURL(audioRef);

// //       await addDoc(collection(db, "messages"), {
// //         type: "audio",
// //         audioUrl: url,
// //         userId: user.uid,
// //         userName: user.displayName,
// //         userPhoto: user.photoURL,
// //         timestamp: serverTimestamp(),
// //         reactions: {},
// //       });
// //     };

// //     mediaRecorderRef.current.start();
// //     setRecording(true);
// //   };
// //   const stopRecording = () => {
// //     mediaRecorderRef.current.stop();
// //     setRecording(false);
// //   };

// //   // 🔹 Reactions (one per user per message)
// //   const addReaction = async (msg, emoji) => {
// //     if (!user) return;
// //     const msgRef = doc(db, "messages", msg.id);

// //     // Remove existing reaction by this user
// //     const currentReactions = msg.reactions || {};
// //     const newReactions = {};
// //     for (const [key, arr] of Object.entries(currentReactions)) {
// //       newReactions[key] = arr.filter((uid) => uid !== user.uid);
// //     }

// //     // Add the new one
// //     if (!newReactions[emoji]) newReactions[emoji] = [];
// //     newReactions[emoji].push(user.uid);

// //     await updateDoc(msgRef, { reactions: newReactions });
// //     setOpenEmojiId(null);
// //   };

// //   // 🔹 Typing handler
// //   const handleTyping = async (e) => {
// //     setInput(e.target.value);
// //     if (!user) return;
// //     const typingRef = rtdbRef(rtdb, `typing/${user.uid}`);
// //     if (e.target.value.length > 0) {
// //       await set(typingRef, { uid: user.uid, name: user.displayName, isTyping: true });
// //     } else {
// //       await remove(typingRef);
// //     }
// //   };

// //   // 🔹 Handle Enter key (send like WhatsApp)
// //   const handleKeyDown = (e) => {
// //     if (e.key === "Enter" && !e.shiftKey) {
// //       e.preventDefault();
// //       sendText();
// //     }
// //   };

// //   // =======================
// //   // 🔹 UI
// //   // =======================
// //   if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;
// //   if (!user || user.providerData.length === 0) {
// //     return (
// //       <div className="flex items-center justify-center h-screen">
// //         <div className="bg-white p-8 rounded-2xl shadow-md text-center">
// //           <h1 className="text-2xl font-bold mb-4">K.E.M Chat Room</h1>
// //           <p className="mb-6 text-gray-600">Please sign in with Google to join.</p>
// //           <button onClick={login} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
// //             Login with Google
// //           </button>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="flex flex-col h-screen bg-gray-50">
// //       {/* Header */}
// //       <div className="p-4 bg-blue-600 text-white flex justify-between items-center">
// //         <Link to='/'>
// //         <span className="font-bold text-lg">K.E.M Chat</span>
// //         </Link>
// //         <div className="flex items-center gap-4">
// //           <span className="text-sm opacity-80">{onlineUsers.length} online</span>
// //           <div className="flex -space-x-2">
// //             {onlineUsers.slice(0, 5).map((u, i) => (
// //               <img key={i} src={u.photo} alt="avatar" className="w-6 h-6 rounded-full border-2 border-white" />
// //             ))}
// //           </div>
// //           <button onClick={logout} className="bg-red-500 px-3 py-1 rounded-lg text-sm">
// //             Logout
// //           </button>
// //         </div>
// //       </div>

// //       {/* Messages */}
// //       <div className="flex-1 overflow-y-auto p-4 space-y-3">
// //         {messages.map((msg) => (
// //           <div key={msg.id} className={`flex items-start gap-2 ${msg.userId === user?.uid ? "justify-end" : "justify-start"}`}>
// //             <img src={msg.userPhoto || "/default-avatar.png"} alt="avatar" className="w-8 h-8 rounded-full" />
// //             <div className={`max-w-xs p-3 rounded-2xl shadow relative ${msg.userId === user?.uid ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-800"}`}>
// //               {msg.type === "text" && <p>{msg.text}</p>}
// //               {msg.type === "audio" && <audio controls src={msg.audioUrl} className="w-full"></audio>}
// //               <div className="text-xs mt-1 opacity-70">{msg.userName}</div>

// //               {/* Reactions summary */}
// //               <div className="flex gap-2 mt-1 text-sm">
// //                 {Object.entries(msg.reactions || {}).map(([emoji, arr]) =>
// //                   arr.length > 0 ? (
// //                     <span key={emoji} className="px-2 py-1 bg-white/30 rounded-full text-xs">
// //                       {emoji} {arr.length}
// //                     </span>
// //                   ) : null
// //                 )}
// //               </div>

// //               {/* Emoji menu */}
// //               <button onClick={() => setOpenEmojiId(openEmojiId === msg.id ? null : msg.id)} className="absolute top-1 right-8 text-sm">
// //                 😀
// //               </button>
// //               {openEmojiId === msg.id && (
// //                 <div className="absolute bottom-6 left-8 bg-white text-black rounded shadow p-2 flex gap-2">
// //                   {["🙏", "❤️", "👏"].map((emoji) => (
// //                     <button key={emoji} onClick={() => addReaction(msg, emoji)} className="hover:scale-125">
// //                       {emoji}
// //                     </button>
// //                   ))}
// //                 </div>
// //               )}

// //               {/* Menu (edit/delete) */}
// //               {msg.userId === user?.uid && (
// //                 <>
// //                   <button onClick={() => setOpenMenuId(openMenuId === msg.id ? null : msg.id)} className="absolute top-1 right-1">⋮</button>
// //                   {openMenuId === msg.id && (
// //                     <div className="absolute top-6 right-1 bg-white text-black rounded shadow p-2 flex flex-col text-xs">
// //                       <button
// //                         onClick={() => {
// //                           setInput(msg.text || "");
// //                           setEditingId(msg.id);
// //                           setOpenMenuId(null);
// //                         }}
// //                         className="hover:bg-gray-200 px-2 py-1 rounded"
// //                       >
// //                         ✏️ Edit
// //                       </button>
// //                       <button
// //                         onClick={() => deleteMessage(msg)}
// //                         className="hover:bg-gray-200 px-2 py-1 rounded text-red-500"
// //                       >
// //                         🗑 Delete
// //                       </button>
// //                     </div>
// //                   )}
// //                 </>
// //               )}
// //             </div>
// //           </div>
// //         ))}
// //         {typingUsers.length > 0 && (
// //           <div className="text-sm italic text-gray-500">
// //             {typingUsers.map((u) => u.name).join(", ")} {typingUsers.length === 1 ? "is typing..." : "are typing..."}
// //           </div>
// //         )}
// //         <div ref={bottomRef}></div>
// //       </div>

// //       {/* Input */}
// //       <div className="p-4 flex items-center gap-2 border-t bg-white">
// //         <textarea
// //           value={input}
// //           onChange={handleTyping}
// //           onKeyDown={handleKeyDown}
// //           placeholder={editingId ? "Editing your message..." : "Type your prayer..."}
// //           className="flex-1 p-2 border rounded-lg resize-none"
// //           rows={1}
// //         />
// //         <button onClick={sendText} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
// //           {editingId ? "Update" : "Send"}
// //         </button>
// //         {recording ? (
// //           <button onClick={stopRecording} className="bg-red-500 text-white px-4 py-2 rounded-lg">
// //             Stop 🎙️
// //           </button>
// //         ) : (
// //           <button onClick={startRecording} className="bg-green-500 text-white px-4 py-2 rounded-lg">
// //             Record 🎤
// //           </button>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }











// import { useEffect, useState, useRef } from "react";
// import {
//   collection,
//   addDoc,
//   onSnapshot,
//   serverTimestamp,
//   updateDoc,
//   doc,
//   deleteDoc,
// } from "firebase/firestore";
// import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
// import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
// import {
//   ref as rtdbRef,
//   onDisconnect,
//   set,
//   serverTimestamp as rtdbServerTimestamp,
//   onValue,
//   remove,
// } from "firebase/database";
// import { db, storage, auth, provider, rtdb } from "../firebase/firebase";
// import { Link, useNavigate } from "react-router-dom";

// export default function ChatPage() {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [recording, setRecording] = useState(false);
//   const [editingId, setEditingId] = useState(null);
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [onlineUsers, setOnlineUsers] = useState([]);
//   const [typingUsers, setTypingUsers] = useState([]);
//   const [openMenuId, setOpenMenuId] = useState(null);
//   const [openEmojiId, setOpenEmojiId] = useState(null);
//   const mediaRecorderRef = useRef(null);
//   const chunksRef = useRef([]);
//   const bottomRef = useRef(null);

//   const navigate = useNavigate();

//   // 🔹 Auth listener
//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//       setLoading(false);
//     });
//     return () => unsub();
//   }, []);

//   // 🔹 Login / Logout
//   const login = async () => {
//     await signInWithPopup(auth, provider);
//   };

//   const logout = async () => {
//     if (user) await remove(rtdbRef(rtdb, `typing/${user.uid}`));
//     await signOut(auth);
//     navigate("/"); // ✅ Redirect to homepage after logout
//   };

//   // 🔹 Presence tracking
//   useEffect(() => {
//     if (!user) return;
//     const userStatusRef = rtdbRef(rtdb, `status/${user.uid}`);
//     set(userStatusRef, {
//       state: "online",
//       name: user.displayName,
//       photo: user.photoURL,
//       last_changed: rtdbServerTimestamp(),
//     });
//     onDisconnect(userStatusRef).set({
//       state: "offline",
//       name: user.displayName,
//       photo: user.photoURL,
//       last_changed: rtdbServerTimestamp(),
//     });
//   }, [user]);

//   // 🔹 Load online users
//   useEffect(() => {
//     const statusRef = rtdbRef(rtdb, "status");
//     return onValue(statusRef, (snapshot) => {
//       const val = snapshot.val() || {};
//       const active = Object.values(val).filter((u) => u.state === "online");
//       setOnlineUsers(active);
//     });
//   }, []);

//   // 🔹 Messages
//   useEffect(() => {
//     const unsub = onSnapshot(collection(db, "messages"), (snapshot) => {
//       setMessages(
//         snapshot.docs
//           .map((doc) => ({ id: doc.id, ...doc.data() }))
//           .sort((a, b) => a.timestamp?.toMillis() - b.timestamp?.toMillis())
//       );
//     });
//     return () => unsub();
//   }, []);

//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   // 🔹 Typing
//   useEffect(() => {
//     const typingRef = rtdbRef(rtdb, "typing");
//     return onValue(typingRef, (snapshot) => {
//       const val = snapshot.val() || {};
//       const activeTyping = Object.values(val).filter(
//         (t) => t.isTyping && user && t.uid !== user.uid
//       );
//       setTypingUsers(activeTyping);
//     });
//   }, [user]);

//   // 🔹 Send / Edit text
//   const sendText = async () => {
//     if (!input.trim() || !user) return;

//     if (editingId) {
//       await updateDoc(doc(db, "messages", editingId), { text: input });
//       setEditingId(null);
//     } else {
//       await addDoc(collection(db, "messages"), {
//         type: "text",
//         text: input,
//         userId: user.uid,
//         userName: user.displayName,
//         userPhoto: user.photoURL,
//         timestamp: serverTimestamp(),
//         reactions: {},
//       });
//     }

//     setInput("");
//     await remove(rtdbRef(rtdb, `typing/${user.uid}`));
//   };

//   // 🔹 Delete message
//   const deleteMessage = async (msg) => {
//     if (msg.userId !== user?.uid) return;

//     if (msg.type === "audio" && msg.audioUrl) {
//       try {
//         const fileRef = ref(storage, msg.audioUrl);
//         await deleteObject(fileRef);
//       } catch (err) {
//         console.warn("⚠️ Could not delete audio file:", err.message);
//       }
//     }
//     await deleteDoc(doc(db, "messages", msg.id));
//   };

//   // 🔹 Recording
//   const startRecording = async () => {
//     const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
//     mediaRecorderRef.current = new MediaRecorder(stream);
//     mediaRecorderRef.current.ondataavailable = (e) =>
//       chunksRef.current.push(e.data);

//     mediaRecorderRef.current.onstop = async () => {
//       const blob = new Blob(chunksRef.current, { type: "audio/webm" });
//       chunksRef.current = [];

//       const audioRef = ref(storage, `audio/${user.uid}_${Date.now()}.webm`);
//       await uploadBytes(audioRef, blob);
//       const url = await getDownloadURL(audioRef);

//       await addDoc(collection(db, "messages"), {
//         type: "audio",
//         audioUrl: url,
//         userId: user.uid,
//         userName: user.displayName,
//         userPhoto: user.photoURL,
//         timestamp: serverTimestamp(),
//         reactions: {},
//       });
//     };

//     mediaRecorderRef.current.start();
//     setRecording(true);
//   };

//   const stopRecording = () => {
//     mediaRecorderRef.current.stop();
//     setRecording(false);
//   };

//   // 🔹 Reactions (one per user per message)
//   const addReaction = async (msg, emoji) => {
//     if (!user) return;
//     const msgRef = doc(db, "messages", msg.id);

//     // Remove existing reaction by this user
//     const currentReactions = msg.reactions || {};
//     const newReactions = {};
//     for (const [key, arr] of Object.entries(currentReactions)) {
//       newReactions[key] = arr.filter((uid) => uid !== user.uid);
//     }

//     // Add the new one
//     if (!newReactions[emoji]) newReactions[emoji] = [];
//     newReactions[emoji].push(user.uid);

//     await updateDoc(msgRef, { reactions: newReactions });
//     setOpenEmojiId(null);
//   };

//   // 🔹 Typing handler
//   const handleTyping = async (e) => {
//     setInput(e.target.value);
//     if (!user) return;
//     const typingRef = rtdbRef(rtdb, `typing/${user.uid}`);
//     if (e.target.value.length > 0) {
//       await set(typingRef, { uid: user.uid, name: user.displayName, isTyping: true });
//     } else {
//       await remove(typingRef);
//     }
//   };

//   // 🔹 Handle Enter key (send like WhatsApp)
//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       sendText();
//     }
//   };

//   // =======================
//   // 🔹 UI
//   // =======================
//   if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;
//   if (!user || user.providerData.length === 0) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <div className="bg-white p-8 rounded-2xl shadow-md text-center">
//           <h1 className="text-2xl font-bold mb-4">K.E.M Chat Room</h1>
//           <p className="mb-6 text-gray-600">Please sign in with Google to join.</p>
//           <button onClick={login} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
//             Login with Google
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col h-screen bg-gray-50">
//       {/* Header */}
//       <div className="p-4 bg-blue-600 text-white flex justify-between items-center">
//         <Link to='/'>
//           <span className="font-bold text-lg">K.E.M Chat</span>
//         </Link>
//         <div className="flex items-center gap-4">
//           <span className="text-sm opacity-80">{onlineUsers.length} online</span>
//           <div className="flex -space-x-2">
//             {onlineUsers.slice(0, 5).map((u, i) => (
//               <img key={i} src={u.photo} alt="avatar" className="w-6 h-6 rounded-full border-2 border-white" />
//             ))}
//           </div>
//           <button onClick={logout} className="bg-red-500 px-3 py-1 rounded-lg text-sm">
//             Logout
//           </button>
//         </div>
//       </div>

//       {/* Messages */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-3">
//         {messages.map((msg) => (
//           <div
//             key={msg.id}
//             className={`flex items-start gap-2 ${msg.userId === user?.uid ? "justify-end" : "justify-start"}`}
//           >
//             <img src={msg.userPhoto || "/default-avatar.png"} alt="avatar" className="w-8 h-8 rounded-full" />
//             <div
//               className={`max-w-xs p-3 rounded-2xl shadow relative ${
//                 msg.userId === user?.uid ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-800"
//               }`}
//             >
//               {msg.type === "text" && <p>{msg.text}</p>}
//               {msg.type === "audio" && <audio controls src={msg.audioUrl} className="w-full"></audio>}
//               <div className="text-xs mt-1 opacity-70">{msg.userName}</div>

//               {/* Reactions summary */}
//               <div className="flex gap-2 mt-1 text-sm">
//                 {Object.entries(msg.reactions || {}).map(([emoji, arr]) =>
//                   arr.length > 0 ? (
//                     <span key={emoji} className="px-2 py-1 bg-white/30 rounded-full text-xs">
//                       {emoji} {arr.length}
//                     </span>
//                   ) : null
//                 )}
//               </div>

//               {/* Emoji menu */}
//               <button
//                 onClick={() => setOpenEmojiId(openEmojiId === msg.id ? null : msg.id)}
//                 className="absolute top-1 right-8 text-sm"
//               >
//                 😀
//               </button>
//               {openEmojiId === msg.id && (
//                 <div className="absolute bottom-6 left-8 bg-white text-black rounded shadow p-2 flex gap-2">
//                   {["🙏", "❤️", "👏"].map((emoji) => (
//                     <button key={emoji} onClick={() => addReaction(msg, emoji)} className="hover:scale-125">
//                       {emoji}
//                     </button>
//                   ))}
//                 </div>
//               )}

//               {/* Menu (edit/delete) */}
//               {msg.userId === user?.uid && (
//                 <>
//                   <button
//                     onClick={() => setOpenMenuId(openMenuId === msg.id ? null : msg.id)}
//                     className="absolute top-1 right-1"
//                   >
//                     ⋮
//                   </button>
//                   {openMenuId === msg.id && (
//                     <div className="absolute top-6 right-1 bg-white text-black rounded shadow p-2 flex flex-col text-xs">
//                       <button
//                         onClick={() => {
//                           setInput(msg.text || "");
//                           setEditingId(msg.id);
//                           setOpenMenuId(null);
//                         }}
//                         className="hover:bg-gray-200 px-2 py-1 rounded"
//                       >
//                         ✏️ Edit
//                       </button>
//                       <button
//                         onClick={() => deleteMessage(msg)}
//                         className="hover:bg-gray-200 px-2 py-1 rounded text-red-500"
//                       >
//                         🗑 Delete
//                       </button>
//                     </div>
//                   )}
//                 </>
//               )}
//             </div>
//           </div>
//         ))}
//         {typingUsers.length > 0 && (
//           <div className="text-sm italic text-gray-500">
//             {typingUsers.map((u) => u.name).join(", ")}{" "}
//             {typingUsers.length === 1 ? "is typing..." : "are typing..."}
//           </div>
//         )}
//         <div ref={bottomRef}></div>
//       </div>

//       {/* Input */}
//       <div className="p-4 flex items-center gap-2 border-t bg-white">
//         <textarea
//           value={input}
//           onChange={handleTyping}
//           onKeyDown={handleKeyDown}
//           placeholder={editingId ? "Editing your message..." : "Type your prayer..."}
//           className="flex-1 p-2 border rounded-lg resize-none"
//           rows={1}
//         />
//         <button onClick={sendText} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
//           {editingId ? "Update" : "Send"}
//         </button>
//         {recording ? (
//           <button onClick={stopRecording} className="bg-red-500 text-white px-4 py-2 rounded-lg">
//             Stop 🎙️
//           </button>
//         ) : (
//           <button onClick={startRecording} className="bg-green-500 text-white px-4 py-2 rounded-lg">
//             Record 🎤
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }















// import { useEffect, useState, useRef } from "react";
// import {
//   collection,
//   addDoc,
//   onSnapshot,
//   serverTimestamp,
//   updateDoc,
//   doc,
//   deleteDoc,
// } from "firebase/firestore";
// import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
// import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
// import {
//   ref as rtdbRef,
//   onDisconnect,
//   set,
//   serverTimestamp as rtdbServerTimestamp,
//   onValue,
//   remove,
// } from "firebase/database";
// import { db, storage, auth, provider, rtdb } from "../firebase/firebase";
// import { Link, useNavigate } from "react-router-dom";

// export default function ChatPage() {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [editingId, setEditingId] = useState(null);
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [onlineUsers, setOnlineUsers] = useState([]);
//   const [typingUsers, setTypingUsers] = useState([]);
//   const [openMenuId, setOpenMenuId] = useState(null);
//   const [openEmojiId, setOpenEmojiId] = useState(null);

//   // Voice note states
//   const [isRecording, setIsRecording] = useState(false);
//   const [isPaused, setIsPaused] = useState(false);
//   const [recordingTime, setRecordingTime] = useState(0);
//   const mediaRecorderRef = useRef(null);
//   const chunksRef = useRef([]);
//   const timerRef = useRef(null);

//   const bottomRef = useRef(null);
//   const navigate = useNavigate();

//   // 🔹 Auth listener
//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//       setLoading(false);
//     });
//     return () => unsub();
//   }, []);

//   // 🔹 Login / Logout
//   const login = async () => {
//     await signInWithPopup(auth, provider);
//   };
//   const logout = async () => {
//     if (user) await remove(rtdbRef(rtdb, `typing/${user.uid}`));
//     await signOut(auth);
//     navigate("/");
//   };

//   // 🔹 Presence tracking
//   useEffect(() => {
//     if (!user) return;
//     const userStatusRef = rtdbRef(rtdb, `status/${user.uid}`);
//     set(userStatusRef, {
//       state: "online",
//       name: user.displayName,
//       photo: user.photoURL,
//       last_changed: rtdbServerTimestamp(),
//     });
//     onDisconnect(userStatusRef).set({
//       state: "offline",
//       name: user.displayName,
//       photo: user.photoURL,
//       last_changed: rtdbServerTimestamp(),
//     });
//   }, [user]);

//   // 🔹 Online users
//   useEffect(() => {
//     const statusRef = rtdbRef(rtdb, "status");
//     return onValue(statusRef, (snapshot) => {
//       const val = snapshot.val() || {};
//       const active = Object.values(val).filter((u) => u.state === "online");
//       setOnlineUsers(active);
//     });
//   }, []);

//   // 🔹 Messages
//   useEffect(() => {
//     const unsub = onSnapshot(collection(db, "messages"), (snapshot) => {
//       setMessages(
//         snapshot.docs
//           .map((doc) => ({ id: doc.id, ...doc.data() }))
//           .sort((a, b) => a.timestamp?.toMillis() - b.timestamp?.toMillis())
//       );
//     });
//     return () => unsub();
//   }, []);

//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   // 🔹 Typing indicator
//   useEffect(() => {
//     const typingRef = rtdbRef(rtdb, "typing");
//     return onValue(typingRef, (snapshot) => {
//       const val = snapshot.val() || {};
//       const activeTyping = Object.values(val).filter(
//         (t) => t.isTyping && user && t.uid !== user.uid
//       );
//       setTypingUsers(activeTyping);
//     });
//   }, [user]);

//   // 🔹 Send / Edit text
//   const sendText = async () => {
//     if (!input.trim() || !user) return;

//     if (editingId) {
//       await updateDoc(doc(db, "messages", editingId), { text: input });
//       setEditingId(null);
//     } else {
//       await addDoc(collection(db, "messages"), {
//         type: "text",
//         text: input,
//         userId: user.uid,
//         userName: user.displayName,
//         userPhoto: user.photoURL,
//         timestamp: serverTimestamp(),
//         reactions: {},
//       });
//     }

//     setInput("");
//     await remove(rtdbRef(rtdb, `typing/${user.uid}`));
//   };

//   // 🔹 Delete message
//   const deleteMessage = async (msg) => {
//     if (msg.userId !== user?.uid) return;

//     if (msg.type === "audio" && msg.audioUrl) {
//       try {
//         const fileRef = ref(storage, msg.audioUrl);
//         await deleteObject(fileRef);
//       } catch (err) {
//         console.warn("⚠️ Could not delete audio file:", err.message);
//       }
//     }
//     await deleteDoc(doc(db, "messages", msg.id));
//   };

//   // ================================
//   // 🎤 Voice Note (WhatsApp-style)
//   // ================================
//   const startRecording = async () => {
//     const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
//     mediaRecorderRef.current = new MediaRecorder(stream);
//     chunksRef.current = [];

//     mediaRecorderRef.current.ondataavailable = (e) => {
//       if (e.data.size > 0) chunksRef.current.push(e.data);
//     };

//     mediaRecorderRef.current.onstop = async () => {
//       if (chunksRef.current.length === 0) return; // canceled
//       const blob = new Blob(chunksRef.current, { type: "audio/webm" });
//       chunksRef.current = [];

//       const audioRef = ref(storage, `chat-audio/${user.uid}_${Date.now()}.webm`);
//       await uploadBytes(audioRef, blob);
//       const url = await getDownloadURL(audioRef);

//       await addDoc(collection(db, "messages"), {
//         type: "audio",
//         audioUrl: url,
//         userId: user.uid,
//         userName: user.displayName,
//         userPhoto: user.photoURL,
//         duration: recordingTime,
//         timestamp: serverTimestamp(),
//         reactions: {},
//       });
//     };

//     mediaRecorderRef.current.start();
//     setIsRecording(true);
//     setRecordingTime(0);

//     timerRef.current = setInterval(() => {
//       setRecordingTime((prev) => prev + 1);
//     }, 1000);
//   };

//   const pauseRecording = () => {
//     mediaRecorderRef.current?.pause();
//     setIsPaused(true);
//     clearInterval(timerRef.current);
//   };

//   const resumeRecording = () => {
//     mediaRecorderRef.current?.resume();
//     setIsPaused(false);
//     timerRef.current = setInterval(() => {
//       setRecordingTime((prev) => prev + 1);
//     }, 1000);
//   };

//   const stopRecording = () => {
//     mediaRecorderRef.current?.stop();
//     setIsRecording(false);
//     setIsPaused(false);
//     clearInterval(timerRef.current);
//   };

//   const cancelRecording = () => {
//     mediaRecorderRef.current?.stop();
//     mediaRecorderRef.current = null;
//     chunksRef.current = [];
//     setIsRecording(false);
//     setIsPaused(false);
//     setRecordingTime(0);
//     clearInterval(timerRef.current);
//   };

//   // Format mm:ss
//   const formatTime = (seconds) => {
//     const m = Math.floor(seconds / 60).toString().padStart(2, "0");
//     const s = (seconds % 60).toString().padStart(2, "0");
//     return `${m}:${s}`;
//   };

//   // 🔹 Reactions
//   const addReaction = async (msg, emoji) => {
//     if (!user) return;
//     const msgRef = doc(db, "messages", msg.id);

//     const currentReactions = msg.reactions || {};
//     const newReactions = {};
//     for (const [key, arr] of Object.entries(currentReactions)) {
//       newReactions[key] = arr.filter((uid) => uid !== user.uid);
//     }

//     if (!newReactions[emoji]) newReactions[emoji] = [];
//     newReactions[emoji].push(user.uid);

//     await updateDoc(msgRef, { reactions: newReactions });
//     setOpenEmojiId(null);
//   };

//   // Typing
//   const handleTyping = async (e) => {
//     setInput(e.target.value);
//     if (!user) return;
//     const typingRef = rtdbRef(rtdb, `typing/${user.uid}`);
//     if (e.target.value.length > 0) {
//       await set(typingRef, { uid: user.uid, name: user.displayName, isTyping: true });
//     } else {
//       await remove(typingRef);
//     }
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       sendText();
//     }
//   };

//   // =======================
//   // UI
//   // =======================
//   if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;
//   if (!user || user.providerData.length === 0) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <div className="bg-white p-8 rounded-2xl shadow-md text-center">
//           <h1 className="text-2xl font-bold mb-4">K.E.M Chat Room</h1>
//           <p className="mb-6 text-gray-600">Please sign in with Google to join.</p>
//           <button onClick={login} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
//             Login with Google
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col h-screen bg-gray-50">
//       {/* Header */}
//       <div className="p-4 bg-blue-600 text-white flex justify-between items-center">
//         <Link to="/">
//           <span className="font-bold text-lg">K.E.M Chat</span>
//         </Link>
//         <div className="flex items-center gap-4">
//           <span className="text-sm opacity-80">{onlineUsers.length} online</span>
//           <div className="flex -space-x-2">
//             {onlineUsers.slice(0, 5).map((u, i) => (
//               <img key={i} src={u.photo} alt="avatar" className="w-6 h-6 rounded-full border-2 border-white" />
//             ))}
//           </div>
//           <button onClick={logout} className="bg-red-500 px-3 py-1 rounded-lg text-sm">
//             Logout
//           </button>
//         </div>
//       </div>

//       {/* Messages */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-3">
//         {messages.map((msg) => (
//           <div key={msg.id} className={`flex items-start gap-2 ${msg.userId === user?.uid ? "justify-end" : "justify-start"}`}>
//             <img src={msg.userPhoto || "/default-avatar.png"} alt="avatar" className="w-8 h-8 rounded-full" />
//             <div className={`max-w-xs p-3 rounded-2xl shadow relative ${msg.userId === user?.uid ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-800"}`}>
//               {msg.type === "text" && <p>{msg.text}</p>}
//               {msg.type === "audio" && (
//                 <div className="flex items-center gap-2">
//                   <audio controls src={msg.audioUrl} className="w-40"></audio>
//                   <span className="text-xs">{formatTime(msg.duration || 0)}</span>
//                 </div>
//               )}
//               <div className="text-xs mt-1 opacity-70">{msg.userName}</div>

//               {/* Reactions */}
//               <div className="flex gap-2 mt-1 text-sm">
//                 {Object.entries(msg.reactions || {}).map(([emoji, arr]) =>
//                   arr.length > 0 ? (
//                     <span key={emoji} className="px-2 py-1 bg-white/30 rounded-full text-xs">
//                       {emoji} {arr.length}
//                     </span>
//                   ) : null
//                 )}
//               </div>

//               {/* Emoji menu */}
//               <button onClick={() => setOpenEmojiId(openEmojiId === msg.id ? null : msg.id)} className="absolute top-1 right-8 text-sm">
//                 😀
//               </button>
//               {openEmojiId === msg.id && (
//                 <div className="absolute bottom-6 left-8 bg-white text-black rounded shadow p-2 flex gap-2">
//                   {["🙏", "❤️", "👏"].map((emoji) => (
//                     <button key={emoji} onClick={() => addReaction(msg, emoji)} className="hover:scale-125">
//                       {emoji}
//                     </button>
//                   ))}
//                 </div>
//               )}

//               {/* Menu (edit/delete) */}
//               {msg.userId === user?.uid && (
//                 <>
//                   <button onClick={() => setOpenMenuId(openMenuId === msg.id ? null : msg.id)} className="absolute top-1 right-1">
//                     ⋮
//                   </button>
//                   {openMenuId === msg.id && (
//                     <div className="absolute top-6 right-1 bg-white text-black rounded shadow p-2 flex flex-col text-xs">
//                       <button
//                         onClick={() => {
//                           setInput(msg.text || "");
//                           setEditingId(msg.id);
//                           setOpenMenuId(null);
//                         }}
//                         className="hover:bg-gray-200 px-2 py-1 rounded"
//                       >
//                         ✏️ Edit
//                       </button>
//                       <button onClick={() => deleteMessage(msg)} className="hover:bg-gray-200 px-2 py-1 rounded text-red-500">
//                         🗑 Delete
//                       </button>
//                     </div>
//                   )}
//                 </>
//               )}
//             </div>
//           </div>
//         ))}
//         {typingUsers.length > 0 && (
//           <div className="text-sm italic text-gray-500">
//             {typingUsers.map((u) => u.name).join(", ")} {typingUsers.length === 1 ? "is typing..." : "are typing..."}
//           </div>
//         )}
//         <div ref={bottomRef}></div>
//       </div>

//       {/* Input Bar */}
//       <div className="p-4 flex items-center gap-2 border-t bg-white">
//         {!isRecording ? (
//           <>
//             <textarea
//               value={input}
//               onChange={handleTyping}
//               onKeyDown={handleKeyDown}
//               placeholder={editingId ? "Editing your message..." : "Type a message"}
//               className="flex-1 p-2 border rounded-lg resize-none"
//               rows={1}
//             />
//             {input.trim() ? (
//               <button onClick={sendText} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
//                 Send
//               </button>
//             ) : (
//               <button onClick={startRecording} className="bg-green-500 text-white p-3 rounded-full">
//                 🎤
//               </button>
//             )}
//           </>
//         ) : (
//           <div className="flex items-center gap-3 w-full">
//             <span className="text-red-500 font-bold">{formatTime(recordingTime)}</span>
//             {isPaused ? (
//               <button onClick={resumeRecording} className="bg-yellow-500 text-white px-3 py-2 rounded-lg">
//                 ▶️ Resume
//               </button>
//             ) : (
//               <button onClick={pauseRecording} className="bg-yellow-500 text-white px-3 py-2 rounded-lg">
//                 ⏸️ Pause
//               </button>
//             )}
//             <button onClick={stopRecording} className="bg-blue-600 text-white px-3 py-2 rounded-lg">
//               ✅ Send
//             </button>
//             <button onClick={cancelRecording} className="bg-gray-500 text-white px-3 py-2 rounded-lg">
//               ❌ Cancel
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


// import { useEffect, useState, useRef } from "react";
// import {
//   collection,
//   addDoc,
//   onSnapshot,
//   serverTimestamp,
//   updateDoc,
//   doc,
//   deleteDoc,
// } from "firebase/firestore";
// import {
//   ref,
//   uploadBytes,
//   getDownloadURL,
//   deleteObject,
// } from "firebase/storage";
// import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
// import {
//   ref as rtdbRef,
//   onDisconnect,
//   set,
//   serverTimestamp as rtdbServerTimestamp,
//   onValue,
//   remove,
// } from "firebase/database";
// import { db, storage, auth, provider, rtdb } from "../firebase/firebase";
// import { Link, useNavigate } from "react-router-dom";

// export default function ChatPage() {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [editingId, setEditingId] = useState(null);
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [onlineUsers, setOnlineUsers] = useState([]);
//   const [typingUsers, setTypingUsers] = useState([]);
//   const [openMenuId, setOpenMenuId] = useState(null);
//   const [openEmojiId, setOpenEmojiId] = useState(null);

//   // Voice note states
//   const [isRecording, setIsRecording] = useState(false);
//   const [isPaused, setIsPaused] = useState(false);
//   const [recordingTime, setRecordingTime] = useState(0);
//   const mediaRecorderRef = useRef(null);
//   const chunksRef = useRef([]);
//   const timerRef = useRef(null);

//   const bottomRef = useRef(null);
//   const navigate = useNavigate();

//   // Refs for outside click handling
//   const menuRef = useRef(null);
//   const emojiRef = useRef(null);

//   // 🔹 Close menus when clicking outside
//   useEffect(() => {
//     function handleClickOutside(event) {
//       if (menuRef.current && !menuRef.current.contains(event.target)) {
//         setOpenMenuId(null);
//       }
//       if (emojiRef.current && !emojiRef.current.contains(event.target)) {
//         setOpenEmojiId(null);
//       }
//     }
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // 🔹 Auth listener
//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//       setLoading(false);
//     });
//     return () => unsub();
//   }, []);

//   // 🔹 Login / Logout
//   const login = async () => {
//     await signInWithPopup(auth, provider);
//   };
//   const logout = async () => {
//     if (user) await remove(rtdbRef(rtdb, `typing/${user.uid}`));
//     await signOut(auth);
//     navigate("/");
//   };

//   // 🔹 Presence tracking
//   useEffect(() => {
//     if (!user) return;
//     const userStatusRef = rtdbRef(rtdb, `status/${user.uid}`);
//     set(userStatusRef, {
//       state: "online",
//       name: user.displayName,
//       photo: user.photoURL,
//       last_changed: rtdbServerTimestamp(),
//     });
//     onDisconnect(userStatusRef).set({
//       state: "offline",
//       name: user.displayName,
//       photo: user.photoURL,
//       last_changed: rtdbServerTimestamp(),
//     });
//   }, [user]);

//   // 🔹 Online users
//   useEffect(() => {
//     const statusRef = rtdbRef(rtdb, "status");
//     return onValue(statusRef, (snapshot) => {
//       const val = snapshot.val() || {};
//       const active = Object.values(val).filter((u) => u.state === "online");
//       setOnlineUsers(active);
//     });
//   }, []);

//   // 🔹 Messages
//   useEffect(() => {
//     const unsub = onSnapshot(collection(db, "messages"), (snapshot) => {
//       setMessages(
//         snapshot.docs
//           .map((doc) => ({ id: doc.id, ...doc.data() }))
//           .sort((a, b) => a.timestamp?.toMillis() - b.timestamp?.toMillis())
//       );
//     });
//     return () => unsub();
//   }, []);

//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   // 🔹 Typing indicator
//   useEffect(() => {
//     const typingRef = rtdbRef(rtdb, "typing");
//     return onValue(typingRef, (snapshot) => {
//       const val = snapshot.val() || {};
//       const activeTyping = Object.values(val).filter(
//         (t) => t.isTyping && user && t.uid !== user.uid
//       );
//       setTypingUsers(activeTyping);
//     });
//   }, [user]);

//   // 🔹 Send / Edit text
//   const sendText = async () => {
//     if (!input.trim() || !user) return;

//     if (editingId) {
//       await updateDoc(doc(db, "messages", editingId), { text: input });
//       setEditingId(null);
//     } else {
//       await addDoc(collection(db, "messages"), {
//         type: "text",
//         text: input,
//         userId: user.uid,
//         userName: user.displayName,
//         userPhoto: user.photoURL,
//         timestamp: serverTimestamp(),
//         reactions: {},
//       });
//     }

//     setInput("");
//     await remove(rtdbRef(rtdb, `typing/${user.uid}`));
//   };

//   // 🔹 Delete message
//   const deleteMessage = async (msg) => {
//     if (msg.userId !== user?.uid) return;

//     if (
//       (msg.type === "audio" ||
//         msg.type === "file" ||
//         msg.type === "image" ||
//         msg.type === "pdf") &&
//       msg.fileUrl
//     ) {
//       try {
//         const fileRef = ref(storage, msg.fileUrl);
//         await deleteObject(fileRef);
//       } catch (err) {
//         console.warn("⚠️ Could not delete file:", err.message);
//       }
//     }
//     await deleteDoc(doc(db, "messages", msg.id));
//   };

//   // ================================
//   // 🎤 Voice Note (WhatsApp-style)
//   // ================================
//   const startRecording = async () => {
//     const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
//     mediaRecorderRef.current = new MediaRecorder(stream);
//     chunksRef.current = [];

//     mediaRecorderRef.current.ondataavailable = (e) => {
//       if (e.data.size > 0) chunksRef.current.push(e.data);
//     };

//     mediaRecorderRef.current.onstop = async () => {
//       if (chunksRef.current.length === 0) return; // canceled
//       const blob = new Blob(chunksRef.current, { type: "audio/webm" });
//       chunksRef.current = [];

//       const audioRef = ref(storage, `chat-audio/${user.uid}_${Date.now()}.webm`);
//       await uploadBytes(audioRef, blob);
//       const url = await getDownloadURL(audioRef);

//       await addDoc(collection(db, "messages"), {
//         type: "audio",
//         audioUrl: url,
//         userId: user.uid,
//         userName: user.displayName,
//         userPhoto: user.photoURL,
//         duration: recordingTime,
//         timestamp: serverTimestamp(),
//         reactions: {},
//       });
//     };

//     mediaRecorderRef.current.start();
//     setIsRecording(true);
//     setRecordingTime(0);

//     timerRef.current = setInterval(() => {
//       setRecordingTime((prev) => prev + 1);
//     }, 1000);
//   };

//   const pauseRecording = () => {
//     mediaRecorderRef.current?.pause();
//     setIsPaused(true);
//     clearInterval(timerRef.current);
//   };

//   const resumeRecording = () => {
//     mediaRecorderRef.current?.resume();
//     setIsPaused(false);
//     timerRef.current = setInterval(() => {
//       setRecordingTime((prev) => prev + 1);
//     }, 1000);
//   };

//   const stopRecording = () => {
//     mediaRecorderRef.current?.stop();
//     setIsRecording(false);
//     setIsPaused(false);
//     clearInterval(timerRef.current);
//   };

//   const cancelRecording = () => {
//     mediaRecorderRef.current?.stop();
//     mediaRecorderRef.current = null;
//     chunksRef.current = [];
//     setIsRecording(false);
//     setIsPaused(false);
//     setRecordingTime(0);
//     clearInterval(timerRef.current);
//   };

//   // Format mm:ss
//   const formatTime = (seconds) => {
//     const m = Math.floor(seconds / 60).toString().padStart(2, "0");
//     const s = (seconds % 60).toString().padStart(2, "0");
//     return `${m}:${s}`;
//   };

//   // 🔹 File Upload
//   const handleFileUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file || !user) return;

//     const filePath = `chat-files/${user.uid}_${Date.now()}_${file.name}`;
//     const fileRef = ref(storage, filePath);
//     await uploadBytes(fileRef, file);
//     const url = await getDownloadURL(fileRef);

//     let type = "file";
//     if (file.type.startsWith("image/")) type = "image";
//     else if (file.type.startsWith("application/pdf")) type = "pdf";

//     await addDoc(collection(db, "messages"), {
//       type,
//       fileName: file.name,
//       fileUrl: url,
//       userId: user.uid,
//       userName: user.displayName,
//       userPhoto: user.photoURL,
//       timestamp: serverTimestamp(),
//       reactions: {},
//     });
//   };

//   // 🔹 Reactions
//   const addReaction = async (msg, emoji) => {
//     if (!user) return;
//     const msgRef = doc(db, "messages", msg.id);

//     const currentReactions = msg.reactions || {};
//     const newReactions = {};
//     for (const [key, arr] of Object.entries(currentReactions)) {
//       newReactions[key] = arr.filter((uid) => uid !== user.uid);
//     }

//     if (!newReactions[emoji]) newReactions[emoji] = [];
//     newReactions[emoji].push(user.uid);

//     await updateDoc(msgRef, { reactions: newReactions });
//     setOpenEmojiId(null);
//   };

//   // Typing
//   const handleTyping = async (e) => {
//     setInput(e.target.value);
//     if (!user) return;
//     const typingRef = rtdbRef(rtdb, `typing/${user.uid}`);
//     if (e.target.value.length > 0) {
//       await set(typingRef, { uid: user.uid, name: user.displayName, isTyping: true });
//     } else {
//       await remove(typingRef);
//     }
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       sendText();
//     }
//   };

//   // =======================
//   // UI
//   // =======================
//   if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;
//   if (!user || user.providerData.length === 0) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <div className="bg-white p-8 rounded-2xl shadow-md text-center">
//           <h1 className="text-2xl font-bold mb-4">K.E.M Chat Room</h1>
//           <p className="mb-6 text-gray-600">Please sign in with Google to join.</p>
//           <button onClick={login} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
//             Login with Google
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col h-screen bg-gray-50">
//       {/* Header */}
//       <div className="p-4 bg-blue-600 text-white flex justify-between items-center">
//         <Link to="/">
//           <span className="font-bold text-lg">K.E.M Chat</span>
//         </Link>
//         <div className="flex items-center gap-4">
//           <span className="text-sm opacity-80">{onlineUsers.length} online</span>
//           <div className="flex -space-x-2">
//             {onlineUsers.slice(0, 5).map((u, i) => (
//               <img key={i} src={u.photo} alt="avatar" className="w-6 h-6 rounded-full border-2 border-white" />
//             ))}
//           </div>
//           <button onClick={logout} className="bg-red-500 px-3 py-1 rounded-lg text-sm">
//             Logout
//           </button>
//         </div>
//       </div>

//       {/* Messages */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-3">
//         {messages.map((msg) => (
//           <div key={msg.id} className={`flex items-start gap-2 ${msg.userId === user?.uid ? "justify-end" : "justify-start"}`}>
//             <img src={msg.userPhoto || "/default-avatar.png"} alt="avatar" className="w-8 h-8 rounded-full" />
//             <div className={`max-w-xs p-3 rounded-2xl shadow relative ${msg.userId === user?.uid ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-800"}`}>
//               {msg.type === "text" && <p>{msg.text}</p>}
//               {msg.type === "audio" && (
//                 <div className="flex items-center gap-2">
//                   <audio controls src={msg.audioUrl} className="w-40"></audio>
//                   <span className="text-xs">{formatTime(msg.duration || 0)}</span>
//                 </div>
//               )}
//               {msg.type === "image" && (
//                 <img src={msg.fileUrl} alt="upload" className="rounded-lg max-w-[200px]" />
//               )}
//               {msg.type === "pdf" || msg.type === "file" ? (
//                 <a
//                   href={msg.fileUrl}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="underline text-sm"
//                 >
//                   📄 {msg.fileName}
//                 </a>
//               ) : null}
//               <div className="text-xs mt-1 opacity-70">{msg.userName}</div>

//               {/* Reactions */}
//               <div className="flex gap-2 mt-1 text-sm">
//                 {Object.entries(msg.reactions || {}).map(([emoji, arr]) =>
//                   arr.length > 0 ? (
//                     <span key={emoji} className="px-2 py-1 bg-white/30 rounded-full text-xs">
//                       {emoji} {arr.length}
//                     </span>
//                   ) : null
//                 )}
//               </div>

//               {/* Emoji menu */}
//               <button onClick={() => setOpenEmojiId(openEmojiId === msg.id ? null : msg.id)} className="absolute top-1 right-8 text-sm">
//                 😀
//               </button>
//               {openEmojiId === msg.id && (
//                 <div
//                   ref={emojiRef}
//                   className="absolute bottom-6 left-8 bg-white text-black rounded shadow p-2 flex gap-2"
//                 >
//                   {["🙏", "❤️", "👏"].map((emoji) => (
//                     <button key={emoji} onClick={() => addReaction(msg, emoji)} className="hover:scale-125">
//                       {emoji}
//                     </button>
//                   ))}
//                 </div>
//               )}

//               {/* Menu (edit/delete) */}
//               {msg.userId === user?.uid && (
//                 <>
//                   <button onClick={() => setOpenMenuId(openMenuId === msg.id ? null : msg.id)} className="absolute top-1 right-1">
//                     ⋮
//                   </button>
//                   {openMenuId === msg.id && (
//                     <div
//                       ref={menuRef}
//                       className="absolute top-6 right-1 bg-white text-black rounded shadow p-2 flex flex-col text-xs"
//                     >
//                       <button
//                         onClick={() => {
//                           setInput(msg.text || "");
//                           setEditingId(msg.id);
//                           setOpenMenuId(null);
//                         }}
//                         className="hover:bg-gray-200 px-2 py-1 rounded"
//                       >
//                         ✏️ Edit
//                       </button>
//                       <button
//                         onClick={() => {
//                           deleteMessage(msg);
//                           setOpenMenuId(null);
//                         }}
//                         className="hover:bg-gray-200 px-2 py-1 rounded text-red-500"
//                       >
//                         🗑 Delete
//                       </button>
//                     </div>
//                   )}
//                 </>
//               )}
//             </div>
//           </div>
//         ))}
//         {typingUsers.length > 0 && (
//           <div className="text-sm italic text-gray-500">
//             {typingUsers.map((u) => u.name).join(", ")} {typingUsers.length === 1 ? "is typing..." : "are typing..."}
//           </div>
//         )}
//         <div ref={bottomRef}></div>
//       </div>

//       {/* Input Bar */}
//       <div className="p-4 flex items-center gap-2 border-t bg-white">
//         {!isRecording ? (
//           <>
//             {/* File upload */}
//             <label className="cursor-pointer">
//               📎
//               <input type="file" hidden onChange={handleFileUpload} />
//             </label>

//             <textarea
//               value={input}
//               onChange={handleTyping}
//               onKeyDown={handleKeyDown}
//               placeholder={editingId ? "Editing your message..." : "Type a message"}
//               className="flex-1 p-2 border rounded-lg resize-none"
//               rows={1}
//             />

//             {input.trim() ? (
//               <button onClick={sendText} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
//                 Send
//               </button>
//             ) : (
//               <button onClick={startRecording} className="bg-green-500 text-white p-3 rounded-full">
//                 🎤
//               </button>
//             )}
//           </>
//         ) : (
//           <div className="flex items-center gap-3 w-full">
//             <span className="text-red-500 font-bold">{formatTime(recordingTime)}</span>
//             {isPaused ? (
//               <button onClick={resumeRecording} className="bg-yellow-500 text-white px-3 py-2 rounded-lg">
//                 ▶️ Resume
//               </button>
//             ) : (
//               <button onClick={pauseRecording} className="bg-yellow-500 text-white px-3 py-2 rounded-lg">
//                 ⏸ Pause
//               </button>
//             )}
//             <button onClick={stopRecording} className="bg-green-600 text-white px-3 py-2 rounded-lg">
//               ✅ Send
//             </button>
//             <button onClick={cancelRecording} className="bg-gray-500 text-white px-3 py-2 rounded-lg">
//               ❌ Cancel
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

















// // ChatPage.jsx
// import { useEffect, useState, useRef } from "react";
// import {
//   collection,
//   addDoc,
//   onSnapshot,
//   serverTimestamp,
//   updateDoc,
//   doc,
//   deleteDoc,
// } from "firebase/firestore";
// import {
//   ref,
//   uploadBytes,
//   getDownloadURL,
//   deleteObject,
// } from "firebase/storage";
// import {
//   signInWithPopup,
//   signInWithRedirect,
//   getRedirectResult,
//   signOut,
//   onAuthStateChanged,
// } from "firebase/auth";
// import {
//   ref as rtdbRef,
//   onDisconnect,
//   set,
//   serverTimestamp as rtdbServerTimestamp,
//   onValue,
//   remove,
// } from "firebase/database";
// import { db, storage, auth, provider, rtdb } from "../firebase/firebase";
// import { Link, useNavigate } from "react-router-dom";

// export default function ChatPage() {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [editingId, setEditingId] = useState(null);
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [onlineUsers, setOnlineUsers] = useState([]);
//   const [typingUsers, setTypingUsers] = useState([]);
//   const [openMenuId, setOpenMenuId] = useState(null);
//   const [openEmojiId, setOpenEmojiId] = useState(null);

//   // Voice note
//   const [isRecording, setIsRecording] = useState(false);
//   const [isPaused, setIsPaused] = useState(false);
//   const [recordingTime, setRecordingTime] = useState(0);
//   const mediaRecorderRef = useRef(null);
//   const chunksRef = useRef([]);
//   const timerRef = useRef(null);

//   const bottomRef = useRef(null);
//   const navigate = useNavigate();

//   // refs for menus
//   const menuRef = useRef(null);
//   const emojiRef = useRef(null);

//   // close menus outside click
//   useEffect(() => {
//     function handleClickOutside(e) {
//       if (menuRef.current && !menuRef.current.contains(e.target)) {
//         setOpenMenuId(null);
//       }
//       if (emojiRef.current && !emojiRef.current.contains(e.target)) {
//         setOpenEmojiId(null);
//       }
//     }
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // auth listener
//   // useEffect(() => {
//   //   const unsub = onAuthStateChanged(auth, async (currentUser) => {
//   //     if (!currentUser) {
//   //       // check if returning from redirect
//   //       try {
//   //         const result = await getRedirectResult(auth);
//   //         if (result?.user) {
//   //           setUser(result.user);
//   //         } else {
//   //           setUser(null);
//   //         }
//   //       } catch (err) {
//   //         console.error("Redirect login error:", err);
//   //       }
//   //     } else {
//   //       setUser(currentUser);
//   //     }
//   //     setLoading(false);
//   //   });
//   //   return () => unsub();
//   // }, []);
//   // 🔹 Auth listener
// useEffect(() => {
//   const unsub = onAuthStateChanged(auth, async (currentUser) => {
//     if (currentUser) {
//       setUser(currentUser);
//       setLoading(false);
//     } else {
//       try {
//         // handle redirect login (mobile)
//         const result = await getRedirectResult(auth);
//         if (result?.user) {
//           setUser(result.user);
//         } else {
//           setUser(null);
//         }
//       } catch (err) {
//         console.error("Redirect login error:", err.message);
//         setUser(null);
//       }
//       setLoading(false);
//     }
//   });

//   return () => unsub();
// }, []);


//   // login
//   // const login = async () => {
//   //   try {
//   //     if (/Mobi|Android/i.test(navigator.userAgent)) {
//   //       await signInWithRedirect(auth, provider);
//   //     } else {
//   //       await signInWithPopup(auth, provider);
//   //     }
//   //   } catch (err) {
//   //     console.error("Login failed:", err.message);
//   //   }
//   // };

//   // 🔹 Login button
// const login = async () => {
//   try {
//     if (/Mobi|Android/i.test(navigator.userAgent)) {
//       // Mobile → use redirect
//       await signInWithRedirect(auth, provider);
//     } else {
//       // Desktop → use popup
//       await signInWithPopup(auth, provider);
//     }
//   } catch (err) {
//     console.error("Login failed:", err.message);
//   }
// };

//   // logout
//   const logout = async () => {
//     if (user) await remove(rtdbRef(rtdb, `typing/${user.uid}`));
//     await signOut(auth);
//     navigate("/");
//   };

//   // presence
//   useEffect(() => {
//     if (!user) return;
//     const userStatusRef = rtdbRef(rtdb, `status/${user.uid}`);
//     set(userStatusRef, {
//       state: "online",
//       name: user.displayName,
//       photo: user.photoURL,
//       last_changed: rtdbServerTimestamp(),
//     });
//     onDisconnect(userStatusRef).set({
//       state: "offline",
//       name: user.displayName,
//       photo: user.photoURL,
//       last_changed: rtdbServerTimestamp(),
//     });
//   }, [user]);

//   // online users
//   useEffect(() => {
//     const statusRef = rtdbRef(rtdb, "status");
//     return onValue(statusRef, (snap) => {
//       const val = snap.val() || {};
//       const active = Object.values(val).filter((u) => u.state === "online");
//       setOnlineUsers(active);
//     });
//   }, []);

//   // messages
//   useEffect(() => {
//     const unsub = onSnapshot(collection(db, "messages"), (snap) => {
//       setMessages(
//         snap.docs
//           .map((d) => ({ id: d.id, ...d.data() }))
//           .sort((a, b) => a.timestamp?.toMillis() - b.timestamp?.toMillis())
//       );
//     });
//     return () => unsub();
//   }, []);

//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   // typing indicator
//   useEffect(() => {
//     const typingRef = rtdbRef(rtdb, "typing");
//     return onValue(typingRef, (snap) => {
//       const val = snap.val() || {};
//       const active = Object.values(val).filter(
//         (t) => t.isTyping && user && t.uid !== user.uid
//       );
//       setTypingUsers(active);
//     });
//   }, [user]);

//   // send text
//   const sendText = async () => {
//     if (!input.trim() || !user) return;
//     if (editingId) {
//       await updateDoc(doc(db, "messages", editingId), { text: input });
//       setEditingId(null);
//     } else {
//       await addDoc(collection(db, "messages"), {
//         type: "text",
//         text: input,
//         userId: user.uid,
//         userName: user.displayName,
//         userPhoto: user.photoURL,
//         timestamp: serverTimestamp(),
//         reactions: {},
//       });
//     }
//     setInput("");
//     await remove(rtdbRef(rtdb, `typing/${user.uid}`));
//   };

//   // delete msg
//   const deleteMessage = async (msg) => {
//     if (msg.userId !== user?.uid) return;
//     if (
//       (msg.type === "audio" || msg.type === "file" || msg.type === "image" || msg.type === "pdf") &&
//       msg.fileUrl
//     ) {
//       try {
//         const fileRef = ref(storage, msg.fileUrl);
//         await deleteObject(fileRef);
//       } catch (err) {
//         console.warn("File not deleted:", err.message);
//       }
//     }
//     await deleteDoc(doc(db, "messages", msg.id));
//   };

//   // 🎤 voice note
//   const startRecording = async () => {
//     const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
//     mediaRecorderRef.current = new MediaRecorder(stream);
//     chunksRef.current = [];
//     mediaRecorderRef.current.ondataavailable = (e) => {
//       if (e.data.size > 0) chunksRef.current.push(e.data);
//     };
//     mediaRecorderRef.current.onstop = async () => {
//       if (chunksRef.current.length === 0) return;
//       const blob = new Blob(chunksRef.current, { type: "audio/webm" });
//       const audioRef = ref(storage, `chat-audio/${user.uid}_${Date.now()}.webm`);
//       await uploadBytes(audioRef, blob);
//       const url = await getDownloadURL(audioRef);
//       await addDoc(collection(db, "messages"), {
//         type: "audio",
//         audioUrl: url,
//         userId: user.uid,
//         userName: user.displayName,
//         userPhoto: user.photoURL,
//         duration: recordingTime,
//         timestamp: serverTimestamp(),
//         reactions: {},
//       });
//     };
//     mediaRecorderRef.current.start();
//     setIsRecording(true);
//     setRecordingTime(0);
//     timerRef.current = setInterval(() => {
//       setRecordingTime((t) => t + 1);
//     }, 1000);
//   };

//   const stopRecording = () => {
//     mediaRecorderRef.current?.stop();
//     setIsRecording(false);
//     setIsPaused(false);
//     clearInterval(timerRef.current);
//   };

//   const cancelRecording = () => {
//     mediaRecorderRef.current?.stop();
//     mediaRecorderRef.current = null;
//     chunksRef.current = [];
//     setIsRecording(false);
//     setIsPaused(false);
//     setRecordingTime(0);
//     clearInterval(timerRef.current);
//   };

//   const formatTime = (s) => {
//     const m = Math.floor(s / 60).toString().padStart(2, "0");
//     const sec = (s % 60).toString().padStart(2, "0");
//     return `${m}:${sec}`;
//   };

//   // file upload
//   const handleFileUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file || !user) return;
//     const filePath = `chat-files/${user.uid}_${Date.now()}_${file.name}`;
//     const fileRef = ref(storage, filePath);
//     await uploadBytes(fileRef, file);
//     const url = await getDownloadURL(fileRef);
//     let type = "file";
//     if (file.type.startsWith("image/")) type = "image";
//     else if (file.type === "application/pdf") type = "pdf";
//     await addDoc(collection(db, "messages"), {
//       type,
//       fileName: file.name,
//       fileUrl: url,
//       userId: user.uid,
//       userName: user.displayName,
//       userPhoto: user.photoURL,
//       timestamp: serverTimestamp(),
//       reactions: {},
//     });
//   };

//   // reactions
//   const addReaction = async (msg, emoji) => {
//     if (!user) return;
//     const msgRef = doc(db, "messages", msg.id);
//     const current = msg.reactions || {};
//     const updated = {};
//     for (const [k, arr] of Object.entries(current)) {
//       updated[k] = arr.filter((uid) => uid !== user.uid);
//     }
//     if (!updated[emoji]) updated[emoji] = [];
//     updated[emoji].push(user.uid);
//     await updateDoc(msgRef, { reactions: updated });
//     setOpenEmojiId(null);
//   };

//   // typing
//   const handleTyping = async (e) => {
//     setInput(e.target.value);
//     if (!user) return;
//     const typingRef = rtdbRef(rtdb, `typing/${user.uid}`);
//     if (e.target.value.length > 0) {
//       await set(typingRef, { uid: user.uid, name: user.displayName, isTyping: true });
//     } else {
//       await remove(typingRef);
//     }
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       sendText();
//     }
//   };

//   // ================= UI =================
//   if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;
//   if (!user) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <div className="bg-white p-8 rounded-2xl shadow-md text-center">
//           <h1 className="text-2xl font-bold mb-4">K.E.M Chat Room</h1>
//           <p className="mb-6 text-gray-600">Please sign in with Google to join.</p>
//           <button onClick={login} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
//             Login with Google
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col h-screen bg-gray-50">
//       {/* Header */}
//       <div className="p-4 bg-blue-600 text-white flex justify-between items-center">
//         <Link to="/"><span className="font-bold text-lg">K.E.M Chat</span></Link>
//         <div className="flex items-center gap-4">
//           <span className="text-sm opacity-80">{onlineUsers.length} online</span>
//           <div className="flex -space-x-2">
//             {onlineUsers.slice(0, 5).map((u, i) => (
//               <img key={i} src={u.photo} alt="avatar" className="w-6 h-6 rounded-full border-2 border-white" />
//             ))}
//           </div>
//           <button onClick={logout} className="bg-red-500 px-3 py-1 rounded-lg text-sm">Logout</button>
//         </div>
//       </div>

//       {/* Messages */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-3">
//         {messages.map((msg) => (
//           <div key={msg.id} className={`flex items-start gap-2 ${msg.userId === user.uid ? "justify-end" : "justify-start"}`}>
//             <img src={msg.userPhoto || "/default-avatar.png"} alt="avatar" className="w-8 h-8 rounded-full" />
//             <div className={`max-w-xs p-3 rounded-2xl shadow relative ${msg.userId === user.uid ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-800"}`}>
//               {msg.type === "text" && <p>{msg.text}</p>}
//               {msg.type === "audio" && (
//                 <div className="flex items-center gap-2">
//                   <audio controls src={msg.audioUrl} className="w-40"></audio>
//                   <span className="text-xs">{formatTime(msg.duration || 0)}</span>
//                 </div>
//               )}
//               {msg.type === "image" && <img src={msg.fileUrl} alt="upload" className="rounded-lg max-w-[200px]" />}
//               {(msg.type === "pdf" || msg.type === "file") && (
//                 <a href={msg.fileUrl} target="_blank" rel="noopener noreferrer" className="underline text-sm">
//                   📄 {msg.fileName}
//                 </a>
//               )}
//               <div className="text-xs mt-1 opacity-70">{msg.userName}</div>
//               {/* reactions */}
//               <div className="flex gap-2 mt-1 text-sm">
//                 {Object.entries(msg.reactions || {}).map(([emoji, arr]) =>
//                   arr.length > 0 ? (
//                     <span key={emoji} className="px-2 py-1 bg-white/30 rounded-full text-xs">
//                       {emoji} {arr.length}
//                     </span>
//                   ) : null
//                 )}
//               </div>
//               <button onClick={() => setOpenEmojiId(openEmojiId === msg.id ? null : msg.id)} className="absolute top-1 right-8 text-sm">😀</button>
//               {openEmojiId === msg.id && (
//                 <div ref={emojiRef} className="absolute bottom-6 left-8 bg-white text-black rounded shadow p-2 flex gap-2">
//                   {["🙏", "❤️", "👏"].map((emoji) => (
//                     <button key={emoji} onClick={() => addReaction(msg, emoji)} className="hover:scale-125">
//                       {emoji}
//                     </button>
//                   ))}
//                 </div>
//               )}
//               {msg.userId === user.uid && (
//                 <>
//                   <button onClick={() => setOpenMenuId(openMenuId === msg.id ? null : msg.id)} className="absolute top-1 right-1">⋮</button>
//                   {openMenuId === msg.id && (
//                     <div ref={menuRef} className="absolute top-6 right-1 bg-white text-black rounded shadow p-2 flex flex-col text-xs">
//                       <button onClick={() => { setInput(msg.text || ""); setEditingId(msg.id); setOpenMenuId(null); }} className="hover:bg-gray-200 px-2 py-1 rounded">✏️ Edit</button>
//                       <button onClick={() => { deleteMessage(msg); setOpenMenuId(null); }} className="hover:bg-gray-200 px-2 py-1 rounded text-red-500">🗑 Delete</button>
//                     </div>
//                   )}
//                 </>
//               )}
//             </div>
//           </div>
//         ))}
//         {typingUsers.length > 0 && (
//           <div className="text-sm italic text-gray-500">
//             {typingUsers.map((u) => u.name).join(", ")} {typingUsers.length === 1 ? "is typing..." : "are typing..."}
//           </div>
//         )}
//         <div ref={bottomRef}></div>
//       </div>

//       {/* Input */}
//       <div className="p-4 flex items-center gap-2 border-t bg-white">
//         {!isRecording ? (
//           <>
//             <label className="cursor-pointer">
//               📎
//               <input type="file" hidden onChange={handleFileUpload} />
//             </label>
//             <textarea
//               value={input}
//               onChange={handleTyping}
//               onKeyDown={handleKeyDown}
//               placeholder={editingId ? "Editing your message..." : "Type a message"}
//               className="flex-1 p-2 border rounded-lg resize-none"
//               rows={1}
//             />
//             {input.trim() ? (
//               <button onClick={sendText} className="bg-blue-600 text-white px-4 py-2 rounded-lg">Send</button>
//             ) : (
//               <button onClick={startRecording} className="bg-green-500 text-white p-3 rounded-full">🎤</button>
//             )}
//           </>
//         ) : (
//           <div className="flex items-center gap-3 w-full">
//             <span className="text-red-500 font-bold">{formatTime(recordingTime)}</span>
//             <button onClick={stopRecording} className="bg-green-600 text-white px-3 py-2 rounded-lg">✅ Send</button>
//             <button onClick={cancelRecording} className="bg-gray-500 text-white px-3 py-2 rounded-lg">❌ Cancel</button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }























// import { useEffect, useState, useRef } from "react";
// import {
//   collection,
//   addDoc,
//   onSnapshot,
//   serverTimestamp,
//   updateDoc,
//   doc,
//   deleteDoc,
//   setDoc,
//   getDoc,
// } from "firebase/firestore";
// import {
//   ref,
//   uploadBytes,
//   getDownloadURL,
//   deleteObject,
// } from "firebase/storage";
// import {
//   signInWithPopup,
//   getRedirectResult,
//   signOut,
//   onAuthStateChanged,
// } from "firebase/auth";
// import { db, storage, auth, provider } from "../firebase/firebase";
// import { Link } from "react-router-dom";

// const ADMINS = [
//   "bssBaCT72pd7Vfgb7Au1MbikfL03",
//   "anotherAdminUID123",
//   "yetAnotherAdminUID456",
// ];

// const EMOJIS = ["👍", "❤️", "😂", "🔥", "🙏", "🎉"];

// export default function ChatPage() {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [editingId, setEditingId] = useState(null);
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [groupLocked, setGroupLocked] = useState(false);

//   // 🎤 Voice note state
//   const [isRecording, setIsRecording] = useState(false);
//   const [recordingTime, setRecordingTime] = useState(0);
//   const mediaRecorderRef = useRef(null);
//   const chunksRef = useRef([]);
//   const timerRef = useRef(null);

//   const bottomRef = useRef(null);

//   const isAdmin = user && ADMINS.includes(user.uid);

//   // ✅ Fetch group lock status
//   useEffect(() => {
//     const unsub = onSnapshot(doc(db, "chatSettings", "room"), (snap) => {
//       if (snap.exists()) {
//         setGroupLocked(snap.data().locked);
//       }
//     });
//     return () => unsub();
//   }, []);

//   // ✅ Toggle lock
//   const toggleLock = async () => {
//     if (!isAdmin) return;
//     await setDoc(doc(db, "chatSettings", "room"), { locked: !groupLocked });
//   };

//   // ✅ Ban user
//   const banUser = async (uid) => {
//     if (!isAdmin) return;
//     await setDoc(doc(db, "bannedUsers", uid), { banned: true });
//     alert("User banned and will be removed on next login.");
//   };

//   // ✅ Check ban on login
//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, async (currentUser) => {
//       if (currentUser) {
//         const bannedSnap = await getDoc(doc(db, "bannedUsers", currentUser.uid));
//         if (bannedSnap.exists() && bannedSnap.data().banned) {
//           alert("You are banned from this chat.");
//           await signOut(auth);
//           setUser(null);
//           return;
//         }
//         setUser(currentUser);
//       } else {
//         try {
//           const result = await getRedirectResult(auth);
//           if (result?.user) setUser(result.user);
//           else setUser(null);
//         } catch (err) {
//           console.error("Redirect login error:", err.message);
//           setUser(null);
//         }
//       }
//       setLoading(false);
//     });
//     return () => unsub();
//   }, []);

//   // ✅ Messages listener
//   useEffect(() => {
//     const unsub = onSnapshot(collection(db, "messages"), (snap) => {
//       setMessages(
//         snap.docs
//           .map((d) => ({ id: d.id, ...d.data() }))
//           .sort((a, b) => a.timestamp?.toMillis() - b.timestamp?.toMillis())
//       );
//     });
//     return () => unsub();
//   }, []);

//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   // ✅ Send / update text message
//   const sendMessage = async () => {
//     if (!input.trim()) return;
//     if (editingId) {
//       await updateDoc(doc(db, "messages", editingId), { text: input });
//       setEditingId(null);
//     } else {
//       await addDoc(collection(db, "messages"), {
//         type: "text",
//         text: input,
//         userId: user.uid,
//         userName: user.displayName,
//         userPhoto: user.photoURL,
//         timestamp: serverTimestamp(),
//         reactions: {},
//       });
//     }
//     setInput("");
//   };

//   // ✅ Delete message
//   const deleteMessage = async (msg) => {
//     if (!(isAdmin || msg.userId === user?.uid)) return;
//     if (msg.fileUrl) {
//       try {
//         const fileRef = ref(storage, msg.fileUrl);
//         await deleteObject(fileRef);
//       } catch {}
//     }
//     await deleteDoc(doc(db, "messages", msg.id));
//   };

//   // ✅ File upload (image/video/docs)
//   const handleFileUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     const path = `chat-uploads/${user.uid}_${Date.now()}_${file.name}`;
//     const storageRef = ref(storage, path);
//     await uploadBytes(storageRef, file);
//     const url = await getDownloadURL(storageRef);

//     let type = "file";
//     if (file.type.startsWith("image/")) type = "image";
//     else if (file.type.startsWith("video/")) type = "video";
//     else if (file.type === "application/pdf") type = "pdf";

//     await addDoc(collection(db, "messages"), {
//       type,
//       fileUrl: url,
//       fileName: file.name,
//       userId: user.uid,
//       userName: user.displayName,
//       userPhoto: user.photoURL,
//       timestamp: serverTimestamp(),
//       reactions: {},
//     });
//   };

//   // ✅ Voice note recording
//   const startRecording = async () => {
//     const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
//     const mediaRecorder = new MediaRecorder(stream);
//     mediaRecorderRef.current = mediaRecorder;
//     chunksRef.current = [];
//     mediaRecorder.ondataavailable = (e) => chunksRef.current.push(e.data);
//     mediaRecorder.onstop = async () => {
//       const blob = new Blob(chunksRef.current, { type: "audio/webm" });
//       const path = `chat-audio/${user.uid}_${Date.now()}.webm`;
//       const storageRef = ref(storage, path);
//       await uploadBytes(storageRef, blob);
//       const url = await getDownloadURL(storageRef);

//       await addDoc(collection(db, "messages"), {
//         type: "audio",
//         audioUrl: url,
//         userId: user.uid,
//         userName: user.displayName,
//         userPhoto: user.photoURL,
//         timestamp: serverTimestamp(),
//         reactions: {},
//       });
//     };

//     mediaRecorder.start();
//     setIsRecording(true);
//     setRecordingTime(0);
//     timerRef.current = setInterval(() => {
//       setRecordingTime((t) => t + 1);
//     }, 1000);
//   };

//   const stopRecording = () => {
//     if (!mediaRecorderRef.current) return;
//     mediaRecorderRef.current.stop();
//     mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop());
//     clearInterval(timerRef.current);
//     setIsRecording(false);
//   };

//   const cancelRecording = () => {
//     if (!mediaRecorderRef.current) return;
//     mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop());
//     clearInterval(timerRef.current);
//     setIsRecording(false);
//   };

//   // ✅ Emoji reactions (one per user)
//   const toggleReaction = async (msg, emoji) => {
//     const msgRef = doc(db, "messages", msg.id);
//     const newReactions = { ...(msg.reactions || {}) };

//     // Replace user’s reaction with new one
//     for (const key in newReactions) {
//       newReactions[key] = newReactions[key].filter((uid) => uid !== user.uid);
//     }
//     if (!newReactions[emoji]) newReactions[emoji] = [];
//     newReactions[emoji].push(user.uid);

//     await updateDoc(msgRef, { reactions: newReactions });
//   };

//   // ✅ Format recording time
//   const formatTime = (s) =>
//     `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60)
//       .toString()
//       .padStart(2, "0")}`;

//   // ================= UI =================
//   if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;
//   if (!user) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <div className="bg-white p-8 rounded-2xl shadow-md text-center">
//           <h1 className="text-2xl font-bold mb-4">K.E.M Chat Room</h1>
//           <button
//             onClick={() => signInWithPopup(auth, provider)}
//             className="bg-blue-600 text-white px-4 py-2 rounded-lg"
//           >
//             Login with Google
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col h-screen bg-gray-50">
//       {/* Header */}
//       <div className="p-4 bg-blue-600 text-white flex justify-between items-center">
//         <Link to="/">
//           <span className="font-bold text-lg">K.E.M Chat</span>
//         </Link>
//         <div className="flex items-center gap-4">
//           {isAdmin && (
//             <button
//               onClick={toggleLock}
//               className="bg-yellow-500 px-3 py-1 rounded-lg text-sm"
//             >
//               {groupLocked ? "🔓 Unlock" : "🔒 Lock"}
//             </button>
//           )}
//           <button
//             onClick={() => signOut(auth)}
//             className="bg-red-500 px-3 py-1 rounded-lg text-sm"
//           >
//             Logout
//           </button>
//         </div>
//       </div>

//       {/* Messages */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-3">
//         {messages.map((msg) => (
//           <div
//             key={msg.id}
//             className={`flex items-start gap-2 ${
//               msg.userId === user.uid ? "justify-end" : "justify-start"
//             }`}
//           >
//             <img
//               src={msg.userPhoto || "/default-avatar.png"}
//               alt="avatar"
//               className="w-8 h-8 rounded-full"
//             />
//             <div
//               className={`max-w-xs p-3 rounded-2xl shadow relative ${
//                 msg.userId === user.uid
//                   ? "bg-blue-500 text-white"
//                   : "bg-gray-200 text-gray-800"
//               }`}
//             >
//               {msg.type === "text" && <p>{msg.text}</p>}
//               {msg.type === "audio" && (
//                 <audio controls src={msg.audioUrl} className="w-40"></audio>
//               )}
//               {msg.type === "image" && (
//                 <img src={msg.fileUrl} alt="upload" className="rounded-lg max-w-[200px]" />
//               )}
//               {msg.type === "video" && (
//                 <video controls className="rounded-lg max-w-[200px]">
//                   <source src={msg.fileUrl} />
//                 </video>
//               )}
//               {(msg.type === "pdf" || msg.type === "file") && (
//                 <a href={msg.fileUrl} target="_blank" rel="noopener noreferrer" className="underline text-sm">
//                   📄 {msg.fileName}
//                 </a>
//               )}

//               <div className="text-xs mt-1 opacity-70">{msg.userName}</div>

//               {/* Edit/Delete */}
//               {(isAdmin || msg.userId === user.uid) && (
//                 <div className="absolute top-1 right-1 flex gap-1">
//                   {msg.userId === user.uid && (
//                     <button
//                       onClick={() => {
//                         setEditingId(msg.id);
//                         setInput(msg.text);
//                       }}
//                       className="text-xs bg-green-500 text-white px-2 py-1 rounded"
//                     >
//                       ✏
//                     </button>
//                   )}
//                   <button
//                     onClick={() => deleteMessage(msg)}
//                     className="text-xs bg-red-500 text-white px-2 py-1 rounded"
//                   >
//                     🗑
//                   </button>
//                 </div>
//               )}

//               {/* Emoji Reactions */}
//               <div className="mt-2 flex gap-1 flex-wrap">
//                 {EMOJIS.map((emoji) => {
//                   const count = msg.reactions?.[emoji]?.length || 0;
//                   const reacted = msg.reactions?.[emoji]?.includes(user.uid);
//                   return (
//                     <button
//                       key={emoji}
//                       onClick={() => toggleReaction(msg, emoji)}
//                       className={`text-sm px-1 rounded ${
//                         reacted ? "bg-yellow-300" : "bg-white"
//                       }`}
//                     >
//                       {emoji} {count > 0 && count}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         ))}
//         <div ref={bottomRef}></div>
//       </div>

//       {/* Input */}
//       <div className="p-4 flex items-center gap-2 border-t bg-white">
//         {groupLocked && !isAdmin ? (
//           <div className="text-gray-500 text-sm w-full text-center">
//             🔒 Group is locked. Only admins can send messages.
//           </div>
//         ) : (
//           <>
//             <label className="cursor-pointer">
//               📎
//               <input type="file" className="hidden" onChange={handleFileUpload} />
//             </label>

//             {isRecording ? (
//               <div className="flex items-center gap-2">
//                 <span className="text-red-500 font-bold">{formatTime(recordingTime)}</span>
//                 <button onClick={stopRecording} className="bg-green-500 text-white px-3 py-1 rounded">Send</button>
//                 <button onClick={cancelRecording} className="bg-red-500 text-white px-3 py-1 rounded">Cancel</button>
//               </div>
//             ) : (
//               <>
//                 <textarea
//                   value={input}
//                   onChange={(e) => setInput(e.target.value)}
//                   placeholder="Type a message"
//                   className="flex-1 p-2 border rounded-lg resize-none"
//                   rows={1}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter" && !e.shiftKey) {
//                       e.preventDefault();
//                       sendMessage();
//                     }
//                   }}
//                 />
//                 {input ? (
//                   <>
//                     <button onClick={sendMessage} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
//                       {editingId ? "Update" : "Send"}
//                     </button>
//                     {editingId && (
//                       <button onClick={() => { setEditingId(null); setInput(""); }} className="bg-gray-400 text-white px-3 py-1 rounded">
//                         Cancel
//                       </button>
//                     )}
//                   </>
//                 ) : (
//                   <button onClick={startRecording} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
//                     🎤
//                   </button>
//                 )}
//               </>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   );
// }




















// import { useEffect, useState, useRef } from "react";
// import {
//   collection,
//   addDoc,
//   onSnapshot,
//   serverTimestamp,
//   updateDoc,
//   doc,
//   deleteDoc,
//   setDoc,
//   getDoc,
// } from "firebase/firestore";
// import {
//   ref,
//   uploadBytes,
//   getDownloadURL,
//   deleteObject,
// } from "firebase/storage";
// import {
//   signInWithPopup,
//   getRedirectResult,
//   signOut,
//   onAuthStateChanged,
// } from "firebase/auth";
// import { db, storage, auth, provider } from "../firebase/firebase";
// import { Link } from "react-router-dom";

// const ADMINS = [
//   "bssBaCT72pd7Vfgb7Au1MbikfL03",
//   "anotherAdminUID123",
//   "yetAnotherAdminUID456",
// ];

// const EMOJIS = ["👍", "❤️", "😂", "🔥", "🙏", "🎉"];

// export default function ChatPage() {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [editingId, setEditingId] = useState(null);
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [groupLocked, setGroupLocked] = useState(false);
//   const [onlineUsers, setOnlineUsers] = useState([]); // ✅ track online users

//   // 🎤 Voice note state
//   const [isRecording, setIsRecording] = useState(false);
//   const [recordingTime, setRecordingTime] = useState(0);
//   const mediaRecorderRef = useRef(null);
//   const chunksRef = useRef([]);
//   const timerRef = useRef(null);
//   const cancelledRef = useRef(false); // ✅ flag to cancel recording

//   const bottomRef = useRef(null);

//   const isAdmin = user && ADMINS.includes(user.uid);

//   // ✅ Fetch group lock status
//   useEffect(() => {
//     const unsub = onSnapshot(doc(db, "chatSettings", "room"), (snap) => {
//       if (snap.exists()) {
//         setGroupLocked(snap.data().locked);
//       }
//     });
//     return () => unsub();
//   }, []);

//   // ✅ Track online users
//   useEffect(() => {
//     if (!user) return;

//     const userRef = doc(db, "usersOnline", user.uid);
//     setDoc(userRef, {
//       uid: user.uid,
//       name: user.displayName,
//       photo: user.photoURL,
//       online: true,
//       lastSeen: serverTimestamp(),
//     });

//     const unsub = onSnapshot(collection(db, "usersOnline"), (snap) => {
//       setOnlineUsers(
//         snap.docs.map((d) => ({ id: d.id, ...d.data() })).filter((u) => u.online)
//       );
//     });

//     const handleUnload = async () => {
//       await setDoc(userRef, {
//         uid: user.uid,
//         name: user.displayName,
//         photo: user.photoURL,
//         online: false,
//         lastSeen: serverTimestamp(),
//       });
//     };

//     window.addEventListener("beforeunload", handleUnload);

//     return () => {
//       handleUnload();
//       window.removeEventListener("beforeunload", handleUnload);
//       unsub();
//     };
//   }, [user]);

//   // ✅ Toggle lock
//   const toggleLock = async () => {
//     if (!isAdmin) return;
//     await setDoc(doc(db, "chatSettings", "room"), { locked: !groupLocked });
//   };

//   // ✅ Ban user
//   const banUser = async (uid) => {
//     if (!isAdmin) return;
//     await setDoc(doc(db, "bannedUsers", uid), { banned: true });
//     alert("User banned and will be removed on next login.");
//   };

//   // ✅ Check ban on login
//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, async (currentUser) => {
//       if (currentUser) {
//         const bannedSnap = await getDoc(doc(db, "bannedUsers", currentUser.uid));
//         if (bannedSnap.exists() && bannedSnap.data().banned) {
//           alert("You are banned from this chat.");
//           await signOut(auth);
//           setUser(null);
//           return;
//         }
//         setUser(currentUser);
//       } else {
//         try {
//           const result = await getRedirectResult(auth);
//           if (result?.user) setUser(result.user);
//           else setUser(null);
//         } catch (err) {
//           console.error("Redirect login error:", err.message);
//           setUser(null);
//         }
//       }
//       setLoading(false);
//     });
//     return () => unsub();
//   }, []);

//   // ✅ Messages listener
//   useEffect(() => {
//     const unsub = onSnapshot(collection(db, "messages"), (snap) => {
//       setMessages(
//         snap.docs
//           .map((d) => ({ id: d.id, ...d.data() }))
//           .sort((a, b) => a.timestamp?.toMillis() - b.timestamp?.toMillis())
//       );
//     });
//     return () => unsub();
//   }, []);

//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   // ✅ Send / update text message
//   const sendMessage = async () => {
//     if (!input.trim()) return;
//     if (editingId) {
//       await updateDoc(doc(db, "messages", editingId), { text: input });
//       setEditingId(null);
//     } else {
//       await addDoc(collection(db, "messages"), {
//         type: "text",
//         text: input,
//         userId: user.uid,
//         userName: user.displayName,
//         userPhoto: user.photoURL,
//         timestamp: serverTimestamp(),
//         reactions: {},
//       });
//     }
//     setInput("");
//   };

//   // ✅ Delete message
//   const deleteMessage = async (msg) => {
//     if (!(isAdmin || msg.userId === user?.uid)) return;
//     if (msg.fileUrl) {
//       try {
//         const fileRef = ref(storage, msg.fileUrl);
//         await deleteObject(fileRef);
//       } catch {}
//     }
//     await deleteDoc(doc(db, "messages", msg.id));
//   };

//   // ✅ File upload (image/video/docs)
//   const handleFileUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     const path = `chat-uploads/${user.uid}_${Date.now()}_${file.name}`;
//     const storageRef = ref(storage, path);
//     await uploadBytes(storageRef, file);
//     const url = await getDownloadURL(storageRef);

//     let type = "file";
//     if (file.type.startsWith("image/")) type = "image";
//     else if (file.type.startsWith("video/")) type = "video";
//     else if (file.type === "application/pdf") type = "pdf";

//     await addDoc(collection(db, "messages"), {
//       type,
//       fileUrl: url,
//       fileName: file.name,
//       userId: user.uid,
//       userName: user.displayName,
//       userPhoto: user.photoURL,
//       timestamp: serverTimestamp(),
//       reactions: {},
//     });
//   };

//   // ✅ Voice note recording
//   const startRecording = async () => {
//     const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
//     const mediaRecorder = new MediaRecorder(stream);
//     mediaRecorderRef.current = mediaRecorder;
//     chunksRef.current = [];
//     cancelledRef.current = false; // reset cancel flag

//     mediaRecorder.ondataavailable = (e) => chunksRef.current.push(e.data);
//     mediaRecorder.onstop = async () => {
//       if (cancelledRef.current) return; // ✅ don’t send if cancelled

//       const blob = new Blob(chunksRef.current, { type: "audio/webm" });
//       const path = `chat-audio/${user.uid}_${Date.now()}.webm`;
//       const storageRef = ref(storage, path);
//       await uploadBytes(storageRef, blob);
//       const url = await getDownloadURL(storageRef);

//       await addDoc(collection(db, "messages"), {
//         type: "audio",
//         audioUrl: url,
//         userId: user.uid,
//         userName: user.displayName,
//         userPhoto: user.photoURL,
//         timestamp: serverTimestamp(),
//         reactions: {},
//       });
//     };

//     mediaRecorder.start();
//     setIsRecording(true);
//     setRecordingTime(0);
//     timerRef.current = setInterval(() => {
//       setRecordingTime((t) => t + 1);
//     }, 1000);
//   };

//   const stopRecording = () => {
//     if (!mediaRecorderRef.current) return;
//     mediaRecorderRef.current.stop();
//     mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop());
//     clearInterval(timerRef.current);
//     setIsRecording(false);
//   };

//   const cancelRecording = () => {
//     if (!mediaRecorderRef.current) return;
//     cancelledRef.current = true; // ✅ mark as cancelled
//     mediaRecorderRef.current.stop();
//     mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop());
//     clearInterval(timerRef.current);
//     setIsRecording(false);
//   };

//   // ✅ Emoji reactions (one per user)
//   const toggleReaction = async (msg, emoji) => {
//     const msgRef = doc(db, "messages", msg.id);
//     const newReactions = { ...(msg.reactions || {}) };

//     for (const key in newReactions) {
//       newReactions[key] = newReactions[key].filter((uid) => uid !== user.uid);
//     }
//     if (!newReactions[emoji]) newReactions[emoji] = [];
//     newReactions[emoji].push(user.uid);

//     await updateDoc(msgRef, { reactions: newReactions });
//   };

//   const formatTime = (s) =>
//     `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60)
//       .toString()
//       .padStart(2, "0")}`;

//   // ================= UI =================
//   if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;
//   if (!user) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <div className="bg-white p-8 rounded-2xl shadow-md text-center">
//           <h1 className="text-2xl font-bold mb-4">K.E.M Chat Room</h1>
//           <button
//             onClick={() => signInWithPopup(auth, provider)}
//             className="bg-blue-600 text-white px-4 py-2 rounded-lg"
//           >
//             Login with Google
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col h-screen bg-gray-50">
//       {/* Header */}
//       <div className="p-4 bg-blue-600 text-white flex justify-between items-center">
//         <Link to="/">
//           <span className="font-bold text-lg">K.E.M Chat</span>
//         </Link>
//         <div className="flex items-center gap-4">
//           {/* ✅ Show online users */}
//           <div className="flex -space-x-2">
//             {onlineUsers.slice(0, 5).map((u) => (
//               <img
//                 key={u.id}
//                 src={u.photo || "/default-avatar.png"}
//                 alt={u.name}
//                 title={u.name}
//                 className="w-8 h-8 rounded-full border-2 border-white"
//               />
//             ))}
//             {onlineUsers.length > 5 && (
//               <span className="text-sm">+{onlineUsers.length - 5}</span>
//             )}
//           </div>
//           {isAdmin && (
//             <button
//               onClick={toggleLock}
//               className="bg-yellow-500 px-3 py-1 rounded-lg text-sm"
//             >
//               {groupLocked ? "🔓 Unlock" : "🔒 Lock"}
//             </button>
//           )}
//           <button
//             onClick={() => signOut(auth)}
//             className="bg-red-500 px-3 py-1 rounded-lg text-sm"
//           >
//             Logout
//           </button>
//         </div>
//       </div>

//       {/* Messages */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-3">
//         {messages.map((msg) => (
//           <div
//             key={msg.id}
//             className={`flex items-start gap-2 ${
//               msg.userId === user.uid ? "justify-end" : "justify-start"
//             }`}
//           >
//             <img
//               src={msg.userPhoto || "/default-avatar.png"}
//               alt="avatar"
//               className="w-8 h-8 rounded-full"
//             />
//             <div
//               className={`max-w-xs p-3 rounded-2xl shadow relative ${
//                 msg.userId === user.uid
//                   ? "bg-blue-500 text-white"
//                   : "bg-gray-200 text-gray-800"
//               }`}
//             >
//               {msg.type === "text" && <p>{msg.text}</p>}
//               {msg.type === "audio" && (
//                 <audio controls src={msg.audioUrl} className="w-40"></audio>
//               )}
//               {msg.type === "image" && (
//                 <img src={msg.fileUrl} alt="upload" className="rounded-lg max-w-[200px]" />
//               )}
//               {msg.type === "video" && (
//                 <video controls className="rounded-lg max-w-[200px]">
//                   <source src={msg.fileUrl} />
//                 </video>
//               )}
//               {(msg.type === "pdf" || msg.type === "file") && (
//                 <a href={msg.fileUrl} target="_blank" rel="noopener noreferrer" className="underline text-sm">
//                   📄 {msg.fileName}
//                 </a>
//               )}

//               <div className="text-xs mt-1 opacity-70">{msg.userName}</div>

//               {/* Edit/Delete */}
//               {(isAdmin || msg.userId === user.uid) && (
//                 <div className="absolute top-1 right-1 flex gap-1">
//                   {msg.userId === user.uid && (
//                     <button
//                       onClick={() => {
//                         setEditingId(msg.id);
//                         setInput(msg.text);
//                       }}
//                       className="text-xs bg-green-500 text-white px-2 py-1 rounded"
//                     >
//                       ✏
//                     </button>
//                   )}
//                   <button
//                     onClick={() => deleteMessage(msg)}
//                     className="text-xs bg-red-500 text-white px-2 py-1 rounded"
//                   >
//                     🗑
//                   </button>
//                 </div>
//               )}

//               {/* Emoji Reactions */}
//               <div className="mt-2 flex gap-1 flex-wrap">
//                 {EMOJIS.map((emoji) => {
//                   const count = msg.reactions?.[emoji]?.length || 0;
//                   const reacted = msg.reactions?.[emoji]?.includes(user.uid);
//                   return (
//                     <button
//                       key={emoji}
//                       onClick={() => toggleReaction(msg, emoji)}
//                       className={`text-sm px-1 rounded ${
//                         reacted ? "bg-yellow-300" : "bg-white"
//                       }`}
//                     >
//                       {emoji} {count > 0 && count}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         ))}
//         <div ref={bottomRef}></div>
//       </div>

//       {/* Input */}
//       <div className="p-4 flex items-center gap-2 border-t bg-white">
//         {groupLocked && !isAdmin ? (
//           <div className="text-gray-500 text-sm w-full text-center">
//             🔒 Group is locked. Only admins can send messages.
//           </div>
//         ) : (
//           <>
//             <label className="cursor-pointer">
//               📎
//               <input type="file" className="hidden" onChange={handleFileUpload} />
//             </label>

//             {isRecording ? (
//               <div className="flex items-center gap-2">
//                 <span className="text-red-500 font-bold">{formatTime(recordingTime)}</span>
//                 <button onClick={stopRecording} className="bg-green-500 text-white px-3 py-1 rounded">Send</button>
//                 <button onClick={cancelRecording} className="bg-red-500 text-white px-3 py-1 rounded">Cancel</button>
//               </div>
//             ) : (
//               <>
//                 <textarea
//                   value={input}
//                   onChange={(e) => setInput(e.target.value)}
//                   placeholder="Type a message"
//                   className="flex-1 p-2 border rounded-lg resize-none"
//                   rows={1}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter" && !e.shiftKey) {
//                       e.preventDefault();
//                       sendMessage();
//                     }
//                   }}
//                 />
//                 {input ? (
//                   <>
//                     <button onClick={sendMessage} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
//                       {editingId ? "Update" : "Send"}
//                     </button>
//                     {editingId && (
//                       <button onClick={() => { setEditingId(null); setInput(""); }} className="bg-gray-400 text-white px-3 py-1 rounded">
//                         Cancel
//                       </button>
//                     )}
//                   </>
//                 ) : (
//                   <button onClick={startRecording} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
//                     🎤
//                   </button>
//                 )}
//               </>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

















import { useEffect, useState, useRef } from "react";
import {
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp,
  updateDoc,
  doc,
  deleteDoc,
  setDoc,
  getDoc,
} from "firebase/firestore";
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";
import {
  signInWithPopup,
  getRedirectResult,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { db, storage, auth, provider } from "../firebase/firebase";
import { Link } from "react-router-dom";

const ADMINS = [
  "bssBaCT72pd7Vfgb7Au1MbikfL03",
  "anotherAdminUID123",
  "yetAnotherAdminUID456",
];

const EMOJIS = ["👍", "❤️", "😂", "🔥", "🙏", "🎉"];

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [groupLocked, setGroupLocked] = useState(false);

  // 🎤 Voice note state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);
  const shouldSendRecordingRef = useRef(false); // ✅ control if audio should upload

  // 👥 Online users
  const [onlineCount, setOnlineCount] = useState(0);

  const bottomRef = useRef(null);
  const isAdmin = user && ADMINS.includes(user.uid);

  // ✅ Track presence
  useEffect(() => {
    if (!user) return;
    const userRef = doc(db, "presence", user.uid);

    // Mark user online
    setDoc(userRef, { online: true }, { merge: true });

    // Mark offline on unload
    const handleUnload = () => setDoc(userRef, { online: false }, { merge: true });
    window.addEventListener("beforeunload", handleUnload);

    return () => {
      handleUnload();
      window.removeEventListener("beforeunload", handleUnload);
    };
  }, [user]);

  // ✅ Count online users
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "presence"), (snap) => {
      const count = snap.docs.filter((d) => d.data().online).length;
      setOnlineCount(count);
    });
    return () => unsub();
  }, []);

  // ✅ Fetch group lock status
  useEffect(() => {
    const unsub = onSnapshot(doc(db, "chatSettings", "room"), (snap) => {
      if (snap.exists()) {
        setGroupLocked(snap.data().locked);
      }
    });
    return () => unsub();
  }, []);

  // ✅ Toggle lock
  const toggleLock = async () => {
    if (!isAdmin) return;
    await setDoc(doc(db, "chatSettings", "room"), { locked: !groupLocked });
  };

  // ✅ Ban user
  const banUser = async (uid) => {
    if (!isAdmin) return;
    await setDoc(doc(db, "bannedUsers", uid), { banned: true });
    alert("User banned and will be removed on next login.");
  };

  // ✅ Check ban on login
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        const bannedSnap = await getDoc(doc(db, "bannedUsers", currentUser.uid));
        if (bannedSnap.exists() && bannedSnap.data().banned) {
          alert("You are banned from this chat.");
          await signOut(auth);
          setUser(null);
          return;
        }
        setUser(currentUser);
      } else {
        try {
          const result = await getRedirectResult(auth);
          if (result?.user) setUser(result.user);
          else setUser(null);
        } catch (err) {
          console.error("Redirect login error:", err.message);
          setUser(null);
        }
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  // ✅ Messages listener
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "messages"), (snap) => {
      setMessages(
        snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => a.timestamp?.toMillis() - b.timestamp?.toMillis())
      );
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ✅ Send / update text message
  const sendMessage = async () => {
    if (!input.trim()) return;
    if (editingId) {
      await updateDoc(doc(db, "messages", editingId), { text: input });
      setEditingId(null);
    } else {
      await addDoc(collection(db, "messages"), {
        type: "text",
        text: input,
        userId: user.uid,
        userName: user.displayName,
        userPhoto: user.photoURL,
        timestamp: serverTimestamp(),
        reactions: {},
      });
    }
    setInput("");
  };

  // ✅ Delete message
  const deleteMessage = async (msg) => {
    if (!(isAdmin || msg.userId === user?.uid)) return;
    if (msg.fileUrl) {
      try {
        const fileRef = ref(storage, msg.fileUrl);
        await deleteObject(fileRef);
      } catch {}
    }
    await deleteDoc(doc(db, "messages", msg.id));
  };

  // ✅ File upload (image/video/docs)
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const path = `chat-uploads/${user.uid}_${Date.now()}_${file.name}`;
    const storageRef = ref(storage, path);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);

    let type = "file";
    if (file.type.startsWith("image/")) type = "image";
    else if (file.type.startsWith("video/")) type = "video";
    else if (file.type === "application/pdf") type = "pdf";

    await addDoc(collection(db, "messages"), {
      type,
      fileUrl: url,
      fileName: file.name,
      userId: user.uid,
      userName: user.displayName,
      userPhoto: user.photoURL,
      timestamp: serverTimestamp(),
      reactions: {},
    });
  };

  // ✅ Voice note recording
  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mediaRecorder = new MediaRecorder(stream);
    mediaRecorderRef.current = mediaRecorder;
    chunksRef.current = [];
    shouldSendRecordingRef.current = false; // default cancel
    mediaRecorder.ondataavailable = (e) => chunksRef.current.push(e.data);
    mediaRecorder.onstop = async () => {
      if (!shouldSendRecordingRef.current) {
        chunksRef.current = [];
        return;
      }
      const blob = new Blob(chunksRef.current, { type: "audio/webm" });
      const path = `chat-audio/${user.uid}_${Date.now()}.webm`;
      const storageRef = ref(storage, path);
      await uploadBytes(storageRef, blob);
      const url = await getDownloadURL(storageRef);

      await addDoc(collection(db, "messages"), {
        type: "audio",
        audioUrl: url,
        userId: user.uid,
        userName: user.displayName,
        userPhoto: user.photoURL,
        timestamp: serverTimestamp(),
        reactions: {},
      });
    };

    mediaRecorder.start();
    setIsRecording(true);
    setRecordingTime(0);
    timerRef.current = setInterval(() => {
      setRecordingTime((t) => t + 1);
    }, 1000);
  };

  const stopRecording = () => {
    if (!mediaRecorderRef.current) return;
    shouldSendRecordingRef.current = true; // ✅ allow upload
    mediaRecorderRef.current.stop();
    mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop());
    clearInterval(timerRef.current);
    setIsRecording(false);
  };

  const cancelRecording = () => {
    if (!mediaRecorderRef.current) return;
    shouldSendRecordingRef.current = false; // ❌ block upload
    mediaRecorderRef.current.stop();
    mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop());
    clearInterval(timerRef.current);
    setIsRecording(false);
  };

  // ✅ Emoji reactions (one per user)
  const toggleReaction = async (msg, emoji) => {
    const msgRef = doc(db, "messages", msg.id);
    const newReactions = { ...(msg.reactions || {}) };

    // Replace user’s reaction with new one
    for (const key in newReactions) {
      newReactions[key] = newReactions[key].filter((uid) => uid !== user.uid);
    }
    if (!newReactions[emoji]) newReactions[emoji] = [];
    newReactions[emoji].push(user.uid);

    await updateDoc(msgRef, { reactions: newReactions });
  };

  // ✅ Format recording time
  const formatTime = (s) =>
    `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60)
      .toString()
      .padStart(2, "0")}`;

  // ================= UI =================
  if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;
  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="bg-white p-8 rounded-2xl shadow-md text-center">
          <h1 className="text-2xl font-bold mb-4">K.E.M Chat Room</h1>
          <button
            onClick={() => signInWithPopup(auth, provider)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Login with Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="p-4 bg-blue-600 text-white flex justify-between items-center">
        <Link to="/">
          <span className="font-bold text-lg">K.E.M Chat</span>
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm">👥 {onlineCount} online</span>
          {isAdmin && (
            <button
              onClick={toggleLock}
              className="bg-yellow-500 px-3 py-1 rounded-lg text-sm"
            >
              {groupLocked ? "🔓 Unlock" : "🔒 Lock"}
            </button>
          )}
          <button
            onClick={() => signOut(auth)}
            className="bg-red-500 px-3 py-1 rounded-lg text-sm"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2 ${
              msg.userId === user.uid ? "justify-end" : "justify-start"
            }`}
          >
            <img
              src={msg.userPhoto || "/default-avatar.png"}
              alt="avatar"
              className="w-8 h-8 rounded-full"
            />
            <div
              className={`max-w-xs p-3 rounded-2xl shadow relative ${
                msg.userId === user.uid
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-800"
              }`}
            >
              {msg.type === "text" && <p>{msg.text}</p>}
              {msg.type === "audio" && (
                <audio controls src={msg.audioUrl} className="w-40"></audio>
              )}
              {msg.type === "image" && (
                <img src={msg.fileUrl} alt="upload" className="rounded-lg max-w-[200px]" />
              )}
              {msg.type === "video" && (
                <video controls className="rounded-lg max-w-[200px]">
                  <source src={msg.fileUrl} />
                </video>
              )}
              {(msg.type === "pdf" || msg.type === "file") && (
                <a href={msg.fileUrl} target="_blank" rel="noopener noreferrer" className="underline text-sm">
                  📄 {msg.fileName}
                </a>
              )}

              <div className="text-xs mt-1 opacity-70">{msg.userName}</div>

              {/* Edit/Delete */}
              {(isAdmin || msg.userId === user.uid) && (
                <div className="absolute top-1 right-1 flex gap-1">
                  {msg.userId === user.uid && (
                    <button
                      onClick={() => {
                        setEditingId(msg.id);
                        setInput(msg.text);
                      }}
                      className="text-xs bg-green-500 text-white px-2 py-1 rounded"
                    >
                      ✏
                    </button>
                  )}
                  <button
                    onClick={() => deleteMessage(msg)}
                    className="text-xs bg-red-500 text-white px-2 py-1 rounded"
                  >
                    🗑
                  </button>
                </div>
              )}

              {/* Emoji Reactions */}
              <div className="mt-2 flex gap-1 flex-wrap">
                {EMOJIS.map((emoji) => {
                  const count = msg.reactions?.[emoji]?.length || 0;
                  const reacted = msg.reactions?.[emoji]?.includes(user.uid);
                  return (
                    <button
                      key={emoji}
                      onClick={() => toggleReaction(msg, emoji)}
                      className={`text-sm px-1 rounded ${
                        reacted ? "bg-yellow-300" : "bg-white"
                      }`}
                    >
                      {emoji} {count > 0 && count}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
        <div ref={bottomRef}></div>
      </div>

      {/* Input */}
      <div className="p-4 flex items-center gap-2 border-t bg-white">
        {groupLocked && !isAdmin ? (
          <div className="text-gray-500 text-sm w-full text-center">
            🔒 Group is locked. Only admins can send messages.
          </div>
        ) : (
          <>
            <label className="cursor-pointer">
              📎
              <input type="file" className="hidden" onChange={handleFileUpload} />
            </label>

            {isRecording ? (
              <div className="flex items-center gap-2">
                <span className="text-red-500 font-bold">{formatTime(recordingTime)}</span>
                <button onClick={stopRecording} className="bg-green-500 text-white px-3 py-1 rounded">Send</button>
                <button onClick={cancelRecording} className="bg-red-500 text-white px-3 py-1 rounded">Cancel</button>
              </div>
            ) : (
              <>
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message"
                  className="flex-1 p-2 border rounded-lg resize-none"
                  rows={1}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage();
                    }
                  }}
                />
                {input ? (
                  <>
                    <button onClick={sendMessage} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
                      {editingId ? "Update" : "Send"}
                    </button>
                    {editingId && (
                      <button onClick={() => { setEditingId(null); setInput(""); }} className="bg-gray-400 text-white px-3 py-1 rounded">
                        Cancel
                      </button>
                    )}
                  </>
                ) : (
                  <button onClick={startRecording} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
                    🎤
                  </button>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
