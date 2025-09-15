import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { motion, AnimatePresence } from "framer-motion";

export default function TestimonyCarousel() {
  const [testimonies, setTestimonies] = useState([]);
  const [index, setIndex] = useState(0);

  // ✅ Fetch testimonies from Firestore
  useEffect(() => {
    const q = query(collection(db, "testimonies"), orderBy("date", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setTestimonies(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  // ✅ Auto slide
  useEffect(() => {
    if (testimonies.length === 0) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonies.length);
    }, 30000); // every 3 seconds
    return () => clearInterval(timer);
  }, [testimonies]);

  if (testimonies.length === 0) return null;

  const current = testimonies[index];

  // ✅ Handle Firestore Timestamp or string dates
  const formatDate = (dateVal) => {
    if (!dateVal) return "";
    if (dateVal.toDate) {
      return dateVal.toDate().toLocaleDateString();
    }
    return new Date(dateVal).toLocaleDateString();
  };

  return (
    <section className="w-full bg-gray-900 py-16 my-7">
      <div className="max-w-2xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl shadow-lg bg-blue-600 text-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 1.5 }}
              className="p-6 flex flex-col items-center text-center"
            >
              {current.imageUrl && (
                <img
                  src={current.imageUrl}
                  alt="testimony"
                  className="w-24 h-24 object-cover rounded-full mb-4 border-4 border-white shadow-md"
                />
              )}
              <p className="text-lg italic mb-3">“{current.text}”</p>
              <span className="text-sm opacity-80">
                {formatDate(current.date)}
              </span>
              {/* Blue Divider Accent */}
              <div className="mt-4 h-1 w-12 bg-white rounded-full"></div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
