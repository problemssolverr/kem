// // import React, { useEffect, useState } from "react";
// // import { motion } from "framer-motion";
// // import { db } from "../firebase/firebase"; // ✅ your Firestore config
// // import { collection, getDocs } from "firebase/firestore";

// // export default function EventBanner() {
// //   const [showBanner, setShowBanner] = useState(true);
// //   const [event, setEvent] = useState(null);

// //   // 🔹 Date formatter (29th NOV. 2025)
// //   const formatDate = (dateObj) => {
// //     const options = { day: "numeric", month: "short", year: "numeric" };
// //     const formatted = dateObj.toLocaleDateString("en-US", options);

// //     // Add "st, nd, rd, th" suffix to day
// //     const day = dateObj.getDate();
// //     const suffix =
// //       day % 10 === 1 && day !== 11
// //         ? "st"
// //         : day % 10 === 2 && day !== 12
// //         ? "nd"
// //         : day % 10 === 3 && day !== 13
// //         ? "rd"
// //         : "th";

// //     return formatted.replace(/^\d+/, `${day}${suffix}`).toUpperCase();
// //   };

// //   useEffect(() => {
// //     const fetchEvent = async () => {
// //       try {
// //         const querySnapshot = await getDocs(collection(db, "events"));
// //         const events = querySnapshot.docs.map((doc) => ({
// //           id: doc.id,
// //           ...doc.data(),
// //         }));

// //         if (events.length > 0) {
// //           // Pick the first event (could sort/filter for upcoming)
// //           const nextEvent = events[0];

// //           // Convert Firestore timestamp to JS Date
// //           const expiry = nextEvent.expiryDate?.toDate
// //             ? nextEvent.expiryDate.toDate()
// //             : new Date(nextEvent.expiryDate);

// //           if (expiry && new Date() > expiry) {
// //             setShowBanner(false);
// //           } else {
// //             setEvent({
// //               ...nextEvent,
// //               date: nextEvent.date?.toDate
// //                 ? formatDate(nextEvent.date.toDate())
// //                 : formatDate(new Date(nextEvent.date)),
// //             });
// //           }
// //         } else {
// //           setShowBanner(false);
// //         }
// //       } catch (error) {
// //         console.error("Error fetching event:", error);
// //         setShowBanner(false);
// //       }
// //     };

// //     fetchEvent();
// //   }, []);

// //   if (!showBanner || !event) return null;

// //   return (
// //     <div className="fixed top-0 left-0 w-full bg-[#0B3D91] text-white py-3 z-50">
// //       <motion.div
// //         className="whitespace-nowrap text-center font-semibold text-lg"
// //         animate={{ x: ["100%", "-100%"] }}
// //         transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
// //       >
// //         🎉 {event.title} - {event.tagline} 🎉 {event.date}
// //       </motion.div>
// //     </div>
// //   );
// // }
















// import React, { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import { db } from "../firebase/firebase";
// import { collection, getDocs } from "firebase/firestore";

// export default function EventBanner() {
//   const [showBanner, setShowBanner] = useState(true);
//   const [event, setEvent] = useState(null);

//   useEffect(() => {
//     const fetchEvent = async () => {
//       try {
//         const querySnapshot = await getDocs(collection(db, "events"));
//         const events = querySnapshot.docs.map((doc) => {
//           const data = doc.data();

//           return {
//             id: doc.id,
//             ...data,
//             // ✅ Convert Firestore Timestamps to JS Date
//             date: data.date?.toDate ? data.date.toDate() : data.date,
//             expiryDate: data.expiryDate?.toDate
//               ? data.expiryDate.toDate()
//               : data.expiryDate,
//           };
//         });

//         if (events.length > 0) {
//           const nextEvent = events[0];

//           if (nextEvent.expiryDate && new Date() > nextEvent.expiryDate) {
//             setShowBanner(false);
//           } else {
//             setEvent(nextEvent);
//           }
//         } else {
//           setShowBanner(false);
//         }
//       } catch (error) {
//         console.error("Error fetching event:", error);
//         setShowBanner(false);
//       }
//     };

//     fetchEvent();
//   }, []);

//   if (!showBanner || !event) return null;

//   // ✅ Format date to readable string
//   const formattedDate =
//     event.date instanceof Date
//       ? event.date.toLocaleDateString("en-GB", {
//           day: "2-digit",
//           month: "short",
//           year: "numeric",
//         })
//       : event.date;

//   return (
//     <div className="fixed top-0 left-0 w-full bg-[#166534] text-white py-3 z-[100]">
//       <motion.div
//         className="whitespace-nowrap text-center font-semibold text-lg"
//         animate={{ x: ["100%", "-100%"] }}
//         transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
//       >
//         🎉 {event.title} - {event.tagline} 🎉 {formattedDate}
//       </motion.div>
//     </div>
//   );
// }











import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { db } from "../firebase/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function EventBanner() {
  const [showBanner, setShowBanner] = useState(true);
  const [event, setEvent] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "events"));
        const events = querySnapshot.docs.map((doc) => {
          const data = doc.data();

          return {
            id: doc.id,
            ...data,
            // ✅ Convert Firestore Timestamps to JS Date
            date: data.date?.toDate ? data.date.toDate() : data.date,
            expiryDate: data.expiryDate?.toDate
              ? data.expiryDate.toDate()
              : data.expiryDate,
          };
        });

        if (events.length > 0) {
          const nextEvent = events[0];

          if (nextEvent.expiryDate && new Date() > nextEvent.expiryDate) {
            setShowBanner(false);
          } else {
            setEvent(nextEvent);
          }
        } else {
          setShowBanner(false);
        }
      } catch (error) {
        console.error("Error fetching event:", error);
        setShowBanner(false);
      }
    };

    fetchEvent();
  }, []);

  if (!showBanner || !event) return null;

  // ✅ Format date to readable string
  const formattedDate =
    event.date instanceof Date
      ? event.date.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : event.date;

  return (
    <div className="fixed top-0 left-0 w-full bg-blue-600 text-white py-3 z-[100]">
      <motion.div
        className="whitespace-nowrap text-center font-semibold text-lg"
        animate={{ x: ["100%", "-100%"] }}
        transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
      >
        🎉 {event.title} - {event.tagline} 🎉 {formattedDate}
      </motion.div>
    </div>
  );
}
