// // // // App.jsx
// // // import React, { useEffect, useState } from "react";
// // // import { Routes, Route, useLocation, Navigate } from "react-router-dom";
// // // import { onAuthStateChanged } from "firebase/auth";
// // // import { auth } from "./firebase/firebase";

// // // import Home from "./pages/Home";
// // // import Navbar from "./components/Navbar";
// // // import Chat from "./components/Chat";
// // // import Chatbot from "./components/Chatbot";
// // // import Footer from "./components/Footer";
// // // import About from "./pages/About";
// // // import Resources from "./components/Resources";
// // // import RequestPrayer from "./pages/RequestPrayer";
// // // import ChatPage from "./pages/ChatPage";

// // // import "slick-carousel/slick/slick.css";
// // // import "slick-carousel/slick/slick-theme.css";

// // // // ✅ ProtectedRoute to block anonymous & unauthenticated users
// // // const ProtectedRoute = ({ children }) => {
// // //   const [user, setUser] = useState(null);
// // //   const [loading, setLoading] = useState(true);

// // //   useEffect(() => {
// // //     const unsub = onAuthStateChanged(auth, (currentUser) => {
// // //       setUser(currentUser);
// // //       setLoading(false);

// // //       if (currentUser) {
// // //         console.log("✅ Signed in as:", currentUser.displayName || "Anonymous");
// // //         console.log("👉 UID:", currentUser.uid);
// // //         console.log("👉 Provider:", currentUser.providerData[0]?.providerId);
// // //       }
// // //     });
// // //     return () => unsub();
// // //   }, []);

// // //   if (loading) {
// // //     return (
// // //       <div className="flex items-center justify-center h-screen bg-gray-100">
// // //         <p className="text-gray-600">Checking authentication...</p>
// // //       </div>
// // //     );
// // //   }

// // //   // 🚨 Block if not logged in OR signed in anonymously
// // //   if (!user || user.providerData[0]?.providerId === "anonymous") {
// // //     return <Navigate to="/" replace />;
// // //   }

// // //   return children;
// // // };

// // // const App = () => {
// // //   const location = useLocation();

// // //   // ✅ Hide Navbar & Footer on chatbot and chat-room pages
// // //   const isChatbotPage = location.pathname === "/ask";
// // //   const isChatPage = location.pathname === "/chat-room";

// // //   return (
// // //     <div className="flex flex-col min-h-screen">
// // //       {!isChatbotPage && !isChatPage && <Navbar />}

// // //       <main className="flex-grow">
// // //         <Routes>
// // //           <Route path="/" element={<Home />} />
// // //           <Route path="/chat" element={<Chat />} />
// // //           <Route path="/ask" element={<Chatbot />} />
// // //           <Route path="/about" element={<About />} />
// // //           <Route path="/resources" element={<Resources />} />
// // //           <Route path="/request-prayer" element={<RequestPrayer />} />

// // //           {/* 🔒 ChatRoom only accessible with Google Auth */}
// // //           <Route
// // //             path="/chat-room"
// // //             element={
// // //               <ProtectedRoute>
// // //                 <ChatPage />
// // //               </ProtectedRoute>
// // //             }
// // //           />
// // //         </Routes>
// // //       </main>

// // //       {!isChatbotPage && !isChatPage && <Footer />}
// // //     </div>
// // //   );
// // // };

// // // export default App;










// // // App.jsx
// // import React, { useEffect, useState } from "react";
// // import { Routes, Route, useLocation, Navigate } from "react-router-dom";
// // import { onAuthStateChanged } from "firebase/auth";
// // import { auth } from "./firebase/firebase";

// // import Home from "./pages/Home";
// // import Navbar from "./components/Navbar";
// // import Chat from "./components/Chat";
// // import Chatbot from "./components/Chatbot";
// // import Footer from "./components/Footer";
// // import About from "./pages/About";
// // import Resources from "./components/Resources";
// // import RequestPrayer from "./pages/RequestPrayer";
// // import ChatPage from "./pages/ChatPage";

// // import "slick-carousel/slick/slick.css";
// // import "slick-carousel/slick/slick-theme.css";

// // // ✅ ProtectedRoute that remembers attempted route
// // const ProtectedRoute = ({ children }) => {
// //   const [user, setUser] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const location = useLocation();

// //   useEffect(() => {
// //     const unsub = onAuthStateChanged(auth, (currentUser) => {
// //       setUser(currentUser);
// //       setLoading(false);

// //       if (currentUser) {
// //         console.log("✅ Signed in as:", currentUser.displayName || "Anonymous");
// //         console.log("👉 UID:", currentUser.uid);
// //         console.log("👉 Provider:", currentUser.providerData[0]?.providerId);
// //       }
// //     });
// //     return () => unsub();
// //   }, []);

// //   if (loading) {
// //     return (
// //       <div className="flex items-center justify-center h-screen bg-gray-100">
// //         <p className="text-gray-600">Checking authentication...</p>
// //       </div>
// //     );
// //   }

// //   // 🚨 If not logged in → send them to "/" but remember where they came from
// //   if (!user || user.providerData[0]?.providerId === "anonymous") {
// //     return <Navigate to="/" state={{ from: location }} replace />;
// //   }

// //   return children;
// // };

// // const App = () => {
// //   const location = useLocation();

// //   // ✅ Hide Navbar & Footer on chatbot and chat-room pages
// //   const isChatbotPage = location.pathname === "/ask";
// //   const isChatPage = location.pathname === "/chat-room";

// //   return (
// //     <div className="flex flex-col min-h-screen">
// //       {!isChatbotPage && !isChatPage && <Navbar />}

// //       <main className="flex-grow">
// //         <Routes>
// //           <Route path="/" element={<Home />} />
// //           <Route path="/chat" element={<Chat />} />
// //           <Route path="/ask" element={<Chatbot />} />
// //           <Route path="/about" element={<About />} />
// //           <Route path="/resources" element={<Resources />} />
// //           <Route path="/request-prayer" element={<RequestPrayer />} />

// //           {/* 🔒 ChatRoom only accessible with Google Auth */}
// //           <Route
// //             path="/chat-room"
// //             element={
// //               <ProtectedRoute>
// //                 <ChatPage />
// //               </ProtectedRoute>
// //             }
// //           />
// //         </Routes>
// //       </main>

// //       {!isChatbotPage && !isChatPage && <Footer />}
// //     </div>
// //   );
// // };

// // export default App;


// // // App.jsx
// // import React, { useEffect, useState } from "react";
// // import { Routes, Route, useLocation, Navigate } from "react-router-dom";
// // import { onAuthStateChanged } from "firebase/auth";
// // import { auth } from "./firebase/firebase";

// // import Home from "./pages/Home";
// // import Navbar from "./components/Navbar";
// // import Chat from "./components/Chat";
// // import Chatbot from "./components/Chatbot";
// // import Footer from "./components/Footer";
// // import About from "./pages/About";
// // import Resources from "./components/Resources";
// // import RequestPrayer from "./pages/RequestPrayer";
// // import ChatPage from "./pages/ChatPage";
// // import Login from "./pages/Login"; // 👈 create this page for Google login

// // import "slick-carousel/slick/slick.css";
// // import "slick-carousel/slick/slick-theme.css";

// // // ✅ ProtectedRoute that redirects to /login
// // const ProtectedRoute = ({ children }) => {
// //   const [user, setUser] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const location = useLocation();

// //   useEffect(() => {
// //     const unsub = onAuthStateChanged(auth, (currentUser) => {
// //       setUser(currentUser);
// //       setLoading(false);

// //       if (currentUser) {
// //         console.log("✅ Signed in as:", currentUser.displayName || "Anonymous");
// //         console.log("👉 UID:", currentUser.uid);
// //         console.log("👉 Provider:", currentUser.providerData[0]?.providerId);
// //       }
// //     });
// //     return () => unsub();
// //   }, []);

// //   if (loading) {
// //     return (
// //       <div className="flex items-center justify-center h-screen bg-gray-100">
// //         <p className="text-gray-600">Checking authentication...</p>
// //       </div>
// //     );
// //   }

// //   // 🚨 Redirect unauthenticated users to /login
// //   if (!user || user.providerData[0]?.providerId === "anonymous") {
// //     return <Navigate to="/login" state={{ from: location }} replace />;
// //   }

// //   return children;
// // };

// // const App = () => {
// //   const location = useLocation();

// //   // ✅ Hide Navbar & Footer on chatbot and chat-room pages
// //   const isChatbotPage = location.pathname === "/ask";
// //   const isChatPage = location.pathname === "/chat-room";

// //   return (
// //     <div className="flex flex-col min-h-screen">
// //       {!isChatbotPage && !isChatPage && <Navbar />}

// //       <main className="flex-grow">
// //         <Routes>
// //           <Route path="/" element={<Home />} />
// //           <Route path="/chat" element={<Chat />} />
// //           <Route path="/ask" element={<Chatbot />} />
// //           <Route path="/about" element={<About />} />
// //           <Route path="/resources" element={<Resources />} />
// //           <Route path="/request-prayer" element={<RequestPrayer />} />
// //           <Route path="/login" element={<Login />} /> {/* 👈 Login route */}

// //           {/* 🔒 ChatRoom only accessible with Google Auth */}
// //           <Route
// //             path="/chat-room"
// //             element={
// //               <ProtectedRoute>
// //                 <ChatPage />
// //               </ProtectedRoute>
// //             }
// //           />
// //         </Routes>
// //       </main>

// //       {!isChatbotPage && !isChatPage && <Footer />}
// //     </div>
// //   );
// // };

// // export default App;














// // App.jsx
// import React, { useEffect, useState } from "react";
// import { Routes, Route, useLocation, Navigate, useNavigate } from "react-router-dom";
// import { onAuthStateChanged } from "firebase/auth";
// import { auth } from "./firebase/firebase";

// import Home from "./pages/Home";
// import Navbar from "./components/Navbar";
// import Chat from "./components/Chat";
// import Chatbot from "./components/Chatbot";
// import Footer from "./components/Footer";
// import About from "./pages/About";
// import Resources from "./components/Resources";
// import RequestPrayer from "./pages/RequestPrayer";
// import ChatPage from "./pages/ChatPage";
// import Login from "./pages/Login";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import ResourceDetail from "./components/ResourceDetail";
// import EventBanner from "./components/EventBanner";
// // import SupportUs from "./pages/SupportUs";

// // ✅ ProtectedRoute that redirects to /login or / if logged out from chat-room
// const ProtectedRoute = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const location = useLocation();
//   const navigate = useNavigate();

//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//       setLoading(false);

//       if (!currentUser) {
//         // 👇 If user logs out while in chat-room, send to home
//         if (location.pathname === "/chat-room") {
//           navigate("/", { replace: true });
//         } else {
//           navigate("/login", { replace: true, state: { from: location } });
//         }
//       }
//     });

//     return () => unsub();
//   }, [location, navigate]);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-screen bg-gray-100">
//         <p className="text-gray-600">Checking authentication...</p>
//       </div>
//     );
//   }

//   // 🚨 Redirect unauthenticated users away
//   if (!user || user.providerData[0]?.providerId === "anonymous") {
//     return <Navigate to="/login" state={{ from: location }} replace />;
//   }

//   return children;
// };

// const App = () => {
//   const location = useLocation();

//   // ✅ Hide Navbar & Footer on chatbot and chat-room pages
//   const isChatbotPage = location.pathname === "/ask";
//   const isChatPage = location.pathname === "/chat-room";

//   return (
//     <div className="flex flex-col min-h-screen">
//       <EventBanner />
//       {!isChatbotPage && !isChatPage && <Navbar />}

//       <main className="flex-grow">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/chat" element={<Chat />} />
//           <Route path="/ask" element={<Chatbot />} />
//           <Route path="/about" element={<About />} />
//           {/* <Route path="/support" element={<SupportUs />} /> */}
//           <Route path="/resources" element={<Resources />} />
//           <Route path="/resources/:id" element={<ResourceDetail />} />
//           <Route path="/request-prayer" element={<RequestPrayer />} />
//           <Route path="/login" element={<Login />} />

//           {/* 🔒 ChatRoom only accessible with Google Auth */}
//           <Route
//             path="/chat-room"
//             element={
//               <ProtectedRoute>
//                 <ChatPage />
//               </ProtectedRoute>
//             }
//           />
//         </Routes>
//       </main>

//       {!isChatbotPage && !isChatPage && <Footer />}
//     </div>
//   );
// };

// export default App;














// App.jsx
import React, { useEffect, useState } from "react";
import {
  Routes,
  Route,
  useLocation,
  Navigate,
  useNavigate,
} from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase/firebase";

import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Chat from "./components/Chat";
import Chatbot from "./components/Chatbot";
import Footer from "./components/Footer";
import About from "./pages/About";
import Resources from "./components/Resources";
import RequestPrayer from "./pages/RequestPrayer";
import ChatPage from "./pages/ChatPage";
import Login from "./pages/Login";
import ResourceDetail from "./components/ResourceDetail";
import EventBanner from "./components/EventBanner";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// ✅ ProtectedRoute that redirects to /login or / if logged out from chat-room
const ProtectedRoute = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);

      if (!currentUser) {
        // 👇 If user logs out while in chat-room, send to home
        if (location.pathname === "/chat-room") {
          navigate("/", { replace: true });
        } else {
          navigate("/login", { replace: true, state: { from: location } });
        }
      }
    });

    return () => unsub();
  }, [location, navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p className="text-gray-600">Checking authentication...</p>
      </div>
    );
  }

  // 🚨 Redirect unauthenticated users away
  if (!user || user.providerData[0]?.providerId === "anonymous") {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

const App = () => {
  const location = useLocation();

  // ✅ Hide Navbar, Footer, and Banner on chatbot + chat-room pages
  const isChatbotPage = location.pathname === "/ask";
  const isChatPage = location.pathname === "/chat-room";

  return (
    <div className="flex flex-col min-h-screen pt-12">
      {/* 🎉 Event banner above Navbar */}
      {!isChatbotPage && !isChatPage && <EventBanner />}
      {!isChatbotPage && !isChatPage && <Navbar />}

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/ask" element={<Chatbot />} />
          <Route path="/about" element={<About />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:id" element={<ResourceDetail />} />
          <Route path="/request-prayer" element={<RequestPrayer />} />
          <Route path="/login" element={<Login />} />

          {/* 🔒 ChatRoom only accessible with Google Auth */}
          <Route
            path="/chat-room"
            element={
              <ProtectedRoute>
                <ChatPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>

      {!isChatbotPage && !isChatPage && <Footer />}
    </div>
  );
};

export default App;
