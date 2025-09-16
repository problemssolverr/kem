// // pages/Resources.jsx
// import React from "react";
// import Slider from "react-slick";

// // slick-carousel styles
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const audioSermons = [
//   { title: "Coldwars in Marriages", src: "/codewars1.opus" },
//   { title: "Coldwars in Marriages", src: "/codewars2.opus" },
//   { title: "Coldwars in Marriages", src: "/codewars3.opus" },
// ];

// const pdfResources = [
//   { title: "Fatherlessness in the Home", file: "/pdf/fatherlessness.pdf" },
//   { title: "Spiritual Goals", file: "/pdf/goals.pdf" },
//   { title: "Find Purpose in the Wilderness", file: "/pdf/purpose.pdf" },
// ];

// const sliderSettings = {
//   dots: true,
//   infinite: true,
//   speed: 800,
//   slidesToShow: 2,
//   slidesToScroll: 1,
//   autoplay: true,
//   autoplaySpeed: 3000,
//   arrows: true,
//   responsive: [
//     { breakpoint: 1024, settings: { slidesToShow: 2 } },
//     { breakpoint: 640, settings: { slidesToShow: 1 } },
//   ],
// };

// const Resources = () => {
//   return (
//     <div className="bg-gray-50 text-gray-800">
//       {/* Audio Sermons */}
//       <section className="py-12 bg-gray-900">
//         <h2 className="bg-purple-700 text-white text-2xl font-bold px-6 py-3 rounded-lg block mx-auto text-center w-fit">
//           Audio Sermons
//         </h2>
//         <div className="mt-10 max-w-5xl mx-auto px-6">
//           <Slider {...sliderSettings}>
//             {audioSermons.map((sermon, idx) => (
//               <div key={idx} className="px-4">
//                 <div className="bg-gray-800 rounded-xl shadow-md p-6 text-center">
//                   <h3 className="text-lg font-semibold text-purple-400 mb-3">
//                     {sermon.title}
//                   </h3>
//                   <audio controls className="w-full">
//                     <source src={sermon.src} type="audio/mpeg" />
//                     Your browser does not support the audio element.
//                   </audio>
//                 </div>
//               </div>
//             ))}
//           </Slider>
//         </div>
//       </section>

//       {/* PDF Resources */}
//       <section className="py-12 bg-gray-800">
//         <h2 className="bg-purple-700 text-white text-2xl font-bold px-6 py-3 rounded-lg block mx-auto text-center w-fit">
//           PDF Resources
//         </h2>
//         <div className="mt-10 max-w-5xl mx-auto px-6">
//           <Slider {...sliderSettings}>
//             {pdfResources.map((pdf, idx) => (
//               <div key={idx} className="px-4">
//                 <div className="bg-gray-900 rounded-xl shadow-md p-6 text-center">
//                   <h3 className="text-lg font-semibold text-purple-400 mb-4">
//                     {pdf.title}
//                   </h3>
//                   <a
//                     href={pdf.file}
//                     download
//                     className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold px-4 py-2 rounded-lg shadow"
//                   >
//                     Download PDF
//                   </a>
//                 </div>
//               </div>
//             ))}
//           </Slider>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Resources;


















// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { collection, getDocs } from "firebase/firestore";
// import { db } from "../firebase/firebase"; // ✅ adjust path if needed

// export default function Resources() {
//   const [sermons, setSermons] = useState([]);

//   useEffect(() => {
//     const fetchSermons = async () => {
//       try {
//         const querySnapshot = await getDocs(collection(db, "sermons"));
//         const data = querySnapshot.docs.map((doc) => ({
//           id: doc.id,
//           ...doc.data(),
//         }));
//         setSermons(data);
//       } catch (err) {
//         console.error("Error fetching sermons:", err);
//       }
//     };

//     fetchSermons();
//   }, []);

//   return (
//     <div className="w-full">
//       {/* ✅ Hero Section */}
//       <div
//         className="relative h-64 md:h-80 bg-cover bg-center flex items-center justify-center text-white"
//         style={{ backgroundImage: "url('res.png')" }} // replace with your hero image
//       >
//         <div className="absolute inset-0 bg-black/50" />
//         <div className="relative text-center px-4">
//           <h1 className="text-3xl md:text-5xl font-bold">Sermon Resources</h1>
//           <p className="mt-2 text-lg">
//             Dive into our collection of sermons, reflections, and teachings.
//           </p>
//         </div>
//       </div>

//       {/* ✅ Sermons List */}
//       <div className="max-w-6xl mx-auto p-6">
//         {sermons.length === 0 ? (
//           <p className="text-gray-600">No sermons available yet.</p>
//         ) : (
//           <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {sermons.map((sermon) => (
//               <div
//                 key={sermon.id}
//                 className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition"
//               >
//                 {/* Thumbnail */}
//                 {sermon.image && (
//                   <img
//                     src={sermon.image}
//                     alt={sermon.title}
//                     className="w-full h-40 object-cover"
//                   />
//                 )}

//                 {/* Content */}
//                 <div className="p-4">
//                   <h2 className="text-xl font-semibold text-[#166534]">
//                     {sermon.title}
//                   </h2>

//                   {/* Date */}
//                   <p className="text-sm text-gray-500 mt-1">
//                     {sermon.createdAt?.seconds
//                       ? new Date(
//                           sermon.createdAt.seconds * 1000
//                         ).toLocaleDateString()
//                       : ""}
//                   </p>

//                   {/* Description */}
//                   <p className="text-gray-600 text-sm mt-2 line-clamp-3">
//                     {sermon.description}
//                   </p>

//                   {/* Read More */}
//                   <Link
//                     to={`/resources/${sermon.id}`} // ✅ fixed route
//                     className="inline-block mt-3 text-green-700 font-medium hover:underline"
//                   >
//                     Read More →
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
















import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase"; // ✅ adjust path if needed

export default function Resources() {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "resources")); // ✅ consistent
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setResources(data);
      } catch (err) {
        console.error("Error fetching resources:", err);
      }
    };

    fetchResources();
  }, []);

  return (
    <div className="w-full">
      {/* ✅ Hero Section */}
      <div
        className="relative h-64 md:h-80 bg-cover bg-center flex items-center justify-center text-white"
        style={{ backgroundImage: "url('res.png')" }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative text-center px-4">
          <h1 className="text-3xl md:text-5xl font-bold">Resources</h1>
          <p className="mt-2 text-lg">
            Dive into our collection of sermons, reflections, and teachings.
          </p>
        </div>
      </div>

      {/* ✅ Resources List */}
      <div className="max-w-6xl mx-auto p-6">
        {resources.length === 0 ? (
          <p className="text-gray-600">No resources available yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => (
              <div
                key={resource.id}
                className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition"
              >
                {/* Thumbnail */}
                {resource.image && (
                  <img
                    src={resource.image}
                    alt={resource.title}
                    className="w-full h-40 object-cover"
                  />
                )}

                {/* Content */}
                <div className="p-4">
                  <h2 className="text-xl font-semibold text-[#166534]">
                    {resource.title}
                  </h2>

                  {/* Date */}
                  <p className="text-sm text-gray-500 mt-1">
                    {resource.createdAt?.seconds
                      ? new Date(
                          resource.createdAt.seconds * 1000
                        ).toLocaleDateString()
                      : ""}
                  </p>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mt-2 line-clamp-3">
                    {resource.description}
                  </p>

                  {/* Read More */}
                  <Link
                    to={`/resources/${resource.id}`} // ✅ consistent
                    className="inline-block mt-3 text-green-700 font-medium hover:underline"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
