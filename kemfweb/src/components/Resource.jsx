// // ResourcesSection.jsx
// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { db } from "../firebase/firebase";
// import { collection, getDocs } from "firebase/firestore";

// export default function InfoSection() {
//   const [verses, setVerses] = useState([]);
//   const [indices, setIndices] = useState([0, 1, 2]); // show 3 verses initially

//   // 🔹 Fetch verses from Firestore
//   useEffect(() => {
//     const fetchVerses = async () => {
//       try {
//         const querySnapshot = await getDocs(collection(db, "bibleverses"));
//         const versesData = querySnapshot.docs.map((doc) => ({
//           id: doc.id,
//           ...doc.data(),
//         }));
//         setVerses(versesData);
//       } catch (error) {
//         console.error("Error fetching verses:", error);
//       }
//     };

//     fetchVerses();
//   }, []);

//   // 🔄 Rotate verses every 5s
//   useEffect(() => {
//     if (verses.length === 0) return;

//     const interval = setInterval(() => {
//       setIndices((prev) =>
//         prev.map(() => Math.floor(Math.random() * verses.length))
//       );
//     }, 5000);

//     return () => clearInterval(interval);
//   }, [verses]);

//   return (
//     <section className="relative py-16 bg-gray-900 mt-7">
//       {/* 📖 Verse Cards */}
//       <div className="relative z-10 max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
//         {indices.map((verseIndex, i) => (
//           <div
//             key={i}
//             className="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-center items-center text-center hover:shadow-2xl transition min-h-[150px]"
//           >
//             <div className="relative min-h-[80px] flex items-center justify-center">
//               <AnimatePresence mode="wait">
//                 {verses.length > 0 && (
//                   <motion.p
//                     key={`${i}-${verses[verseIndex]?.id || verseIndex}`}
//                     className="text-gray-900 text-lg font-semibold"
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     transition={{ duration: 1 }}
//                   >
//                     {verses[verseIndex]?.text || "Loading verse..."}
//                   </motion.p>
//                 )}
//               </AnimatePresence>
//             </div>
//             {/* Divider */}
//             <div className="mt-4 h-1 w-12 bg-blue-600 rounded-full"></div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }













import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { db } from "../firebase/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function InfoSection() {
  const [verses, setVerses] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [indices, setIndices] = useState([0, 1]); // for verses
  const [quoteIndex, setQuoteIndex] = useState(0);

  // 🔹 Fetch verses
  useEffect(() => {
    const fetchVerses = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "bibleverses"));
        const versesData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setVerses(versesData);
      } catch (error) {
        console.error("Error fetching verses:", error);
      }
    };

    fetchVerses();
  }, []);

  // 🔹 Fetch motivational quotes
  useEffect(() => {
    const fetchQuotes = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "quotes"));
        const quotesData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setQuotes(quotesData);
      } catch (error) {
        console.error("Error fetching quotes:", error);
      }
    };

    fetchQuotes();
  }, []);

  // 🔄 Rotate verses + quotes every 5s
  useEffect(() => {
    if (verses.length === 0 && quotes.length === 0) return;

    const interval = setInterval(() => {
      if (verses.length > 0) {
        setIndices(() =>
          [0, 1].map(() => Math.floor(Math.random() * verses.length))
        );
      }
      if (quotes.length > 0) {
        setQuoteIndex((prev) => (prev + 1) % quotes.length);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [verses, quotes]);

  return (
    <section className="relative py-16 bg-gray-900 mt-7">
      <div className="relative z-10 max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* First 2 cards → Verses */}
        {indices.map((verseIndex, i) => (
          <div
            key={`verse-${i}`}
            className="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-center items-center text-center hover:shadow-2xl transition min-h-[150px]"
          >
            <div className="relative min-h-[80px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                {verses.length > 0 && (
                  <motion.p
                    key={`${i}-${verses[verseIndex]?.id || verseIndex}`}
                    className="text-gray-900 text-lg font-semibold"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                  >
                    {verses[verseIndex]?.text || "Loading verse..."}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            <div className="mt-4 h-1 w-12 bg-blue-600 rounded-full"></div>
          </div>
        ))}

        {/* Third card → Motivational Quote */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-center items-center text-center hover:shadow-2xl transition min-h-[150px]">
          <div className="relative min-h-[80px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {quotes.length > 0 && (
                <motion.p
                  key={`quote-${quotes[quoteIndex]?.id || quoteIndex}`}
                  className="text-gray-900 text-lg italic"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                >
                  {quotes[quoteIndex]?.text || "Loading quote..."}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          <div className="mt-4 h-1 w-12 bg-purple-600 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
