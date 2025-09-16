// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// // import { Helmet } from "react-helmet-async"; // ✅ SEO
// import { doc, getDoc } from "firebase/firestore";
// import { db } from "../firebase/firebase"; // ✅ adjust path if needed
// import {
//   FaCalendarAlt,
//   FaFacebook,
//   FaTwitter,
//   FaWhatsapp,
//   FaHeart,
//   FaDownload,
// } from "react-icons/fa";

// export default function ResourceDetail() {
//   const { id } = useParams();
//   const [sermon, setSermon] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Like button state
//   const [likes, setLikes] = useState(0);
//   const [liked, setLiked] = useState(false);

//   // ✅ Fetch sermon from Firestore
//   useEffect(() => {
//     const fetchSermon = async () => {
//       try {
//         const docRef = doc(db, "sermons", id);
//         const docSnap = await getDoc(docRef);
//         if (docSnap.exists()) {
//           setSermon({ id: docSnap.id, ...docSnap.data() });
//         } else {
//           setSermon(null);
//         }
//       } catch (err) {
//         console.error("Error fetching sermon:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchSermon();
//   }, [id]);

//   if (loading) {
//     return (
//       <div className="p-10 text-center">
//         <h2 className="text-xl text-gray-600">Loading sermon...</h2>
//       </div>
//     );
//   }

//   if (!sermon) {
//     return (
//       <div className="p-10 text-center">
//         <h2 className="text-2xl font-bold text-red-600">Sermon not found!</h2>
//       </div>
//     );
//   }

//   // Format date from Firestore Timestamp
//   const formattedDate = sermon.createdAt?.seconds
//     ? new Date(sermon.createdAt.seconds * 1000).toDateString()
//     : "No date";

//   // Share links
//   const currentUrl = `https://kingdomexpansionmovement.com/sermons/${id}`;
//   const facebookShare = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
//     currentUrl
//   )}`;
//   const twitterShare = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
//     currentUrl
//   )}&text=${encodeURIComponent(sermon.title)}`;
//   const whatsappShare = `https://wa.me/?text=${encodeURIComponent(
//     sermon.title + " " + currentUrl
//   )}`;

//   const handleLike = () => {
//     setLikes(liked ? likes - 1 : likes + 1);
//     setLiked(!liked);
//   };

//   // ✅ Generate PDF for download
//   const handleDownloadPDF = () => {
//     const element = document.createElement("a");
//     const content = `
//       Title: ${sermon.title}
//       Date: ${formattedDate}
//       Author: ${sermon.author}
      
//       Description:
//       ${sermon.description}
      
//       Content:
//       ${sermon.content}
//     `;

//     const file = new Blob([content], { type: "application/pdf" });
//     element.href = URL.createObjectURL(file);
//     element.download = `${sermon.title}.pdf`;
//     document.body.appendChild(element);
//     element.click();
//   };

//   return (
//     <div className="w-full">
//       {/* ✅ SEO Tags */}
//       {/* <Helmet>
//         <title>{sermon.title} | Village Preacher Sermons</title>
//         <meta
//           name="description"
//           content={
//             sermon.content?.slice(0, 150) ||
//             "Powerful sermon message from The Village Preacher"
//           }
//         />
//         <meta
//           name="keywords"
//           content={`christian sermons, ${sermon.title}, gospel, faith, hope`}
//         />
//         <meta property="og:title" content={sermon.title} />
//         <meta property="og:description" content={sermon.content?.slice(0, 150)} />
//         <meta property="og:image" content={sermon.image} />
//         <meta property="og:type" content="article" />
//         <meta property="og:url" content={currentUrl} />
//         <link rel="canonical" href={currentUrl} />
//       </Helmet> */}

//       {/* Hero Section */}
//       <section className="relative h-[50vh] flex items-center justify-center text-center text-white">
//         <img
//           src={sermon.image}
//           alt={sermon.title}
//           className="absolute inset-0 w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-black bg-opacity-60" />
//         <div className="relative z-10 px-6">
//           <h1 className="text-4xl md:text-5xl font-bold">{sermon.title}</h1>
//         </div>
//       </section>

//       {/* Sermon Content */}
//       <section className="bg-white py-16 px-6 max-w-4xl mx-auto">
//         {/* Date */}
//         <p className="flex items-center gap-2 text-gray-500 text-sm mb-6">
//           <FaCalendarAlt className="text-[#C62828]" />
//           {formattedDate}
//         </p>

//         {/* Content */}
//         <p className="text-gray-700 leading-relaxed whitespace-pre-line mb-8">
//           {sermon.content}
//         </p>

//         {/* ✅ Audio Player */}
//         {sermon.audio && (
//           <div className="mb-8">
//             <h3 className="text-lg font-semibold mb-2">🎵 Listen to the sermon</h3>
//             <audio controls className="w-full">
//               <source src={sermon.audio} type="audio/mpeg" />
//               Your browser does not support the audio element.
//             </audio>
//           </div>
//         )}

//         {/* Author */}
//         <p className="text-gray-800 font-semibold mb-6">
//           ✍️ Author:{" "}
//           <span className="text-[#0B3D91]">
//             {sermon.author || "The Village Preacher"}
//           </span>
//         </p>

//         {/* ✅ Download as PDF */}
//         <button
//           onClick={handleDownloadPDF}
//           className="flex items-center gap-2 px-4 py-2 mb-8 bg-[#0B3D91] text-white rounded-lg hover:bg-[#072c6b] transition"
//         >
//           <FaDownload /> Download as PDF
//         </button>

//         {/* Social Share */}
//         <div className="flex items-center gap-4 mb-8">
//           <span className="font-semibold text-gray-700">Share:</span>
//           <a
//             href={facebookShare}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-blue-600 hover:text-blue-800 text-xl"
//           >
//             <FaFacebook />
//           </a>
//           <a
//             href={twitterShare}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-blue-400 hover:text-blue-600 text-xl"
//           >
//             <FaTwitter />
//           </a>
//           <a
//             href={whatsappShare}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-green-500 hover:text-green-700 text-xl"
//           >
//             <FaWhatsapp />
//           </a>
//         </div>

//         {/* Like Button */}
//         <button
//           onClick={handleLike}
//           className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition ${
//             liked
//               ? "bg-red-600 text-white"
//               : "bg-gray-200 text-gray-700 hover:bg-gray-300"
//           }`}
//         >
//           <FaHeart className={liked ? "text-white" : "text-red-600"} />
//           {liked ? "Liked" : "Like"} ({likes})
//         </button>
//       </section>
//     </div>
//   );
// }










// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// // import { Helmet } from "react-helmet-async";
// import { FaCalendarAlt, FaFacebook, FaTwitter, FaWhatsapp, FaHeart, FaDownload } from "react-icons/fa";
// import { db } from "../firebase/firebase";
// import { doc, getDoc } from "firebase/firestore";

// export default function ResourceDetail() {
//   const { id } = useParams();
//   const [sermon, setSermon] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [likes, setLikes] = useState(0);
//   const [liked, setLiked] = useState(false);

//   useEffect(() => {
//     const fetchSermon = async () => {
//       try {
//         const docRef = doc(db, "sermons", id);
//         const docSnap = await getDoc(docRef);
//         if (docSnap.exists()) {
//           setSermon({ id: docSnap.id, ...docSnap.data() });
//         } else {
//           setSermon(null);
//         }
//       } catch (error) {
//         console.error("❌ Error fetching sermon:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchSermon();
//   }, [id]);

//   if (loading) return <div className="p-10 text-center">⏳ Loading sermon...</div>;
//   if (!sermon) return (
//     <div className="p-10 text-center">
//       <h2 className="text-2xl font-bold text-red-600">Sermon not found!</h2>
//     </div>
//   );

//   const formattedDate = sermon.createdAt
//     ? new Date(sermon.createdAt.seconds * 1000).toDateString()
//     : "No date";

//   const currentUrl = `https://kingdomexpansionmovement.com/sermon/${id}`;

//   const handleShare = (platform) => {
//     const url = encodeURIComponent(currentUrl);
//     const text = encodeURIComponent(sermon.title);

//     if (navigator.share) {
//       navigator.share({
//         title: sermon.title,
//         text: sermon.content?.slice(0, 100) || "Check out this sermon!",
//         url: currentUrl,
//       }).catch((err) => console.warn("Share cancelled:", err));
//       return;
//     }

//     let shareUrl = "";
//     switch (platform) {
//       case "facebook":
//         shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
//         break;
//       case "twitter":
//         shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
//         break;
//       case "whatsapp":
//         shareUrl = `https://wa.me/?text=${text}%20${url}`;
//         break;
//       default:
//         break;
//     }
//     if (shareUrl) window.open(shareUrl, "_blank", "noopener,noreferrer");
//   };

//   const handleLike = () => {
//     setLikes(liked ? likes - 1 : likes + 1);
//     setLiked(!liked);
//   };

//   const handleDownloadPDF = () => {
//     if (!sermon.pdf) return;
//     const link = document.createElement("a");
//     link.href = sermon.pdf;
//     link.download = sermon.title.replace(/\s+/g, "_") + ".pdf";
//     link.target = "_blank";
//     link.rel = "noopener noreferrer";
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   return (
//     <div className="w-full">
//       {/* <Helmet>
//         <title>{sermon.title}</title>
//         <meta
//           name="description"
//           content={sermon.content?.slice(0, 150) || "Powerful sermon message from kem"}
//         />
//         <meta name="keywords" content={`christian sermons, ${sermon.title}, gospel, faith, hope`} />
//         <meta property="og:title" content={sermon.title} />
//         <meta property="og:description" content={sermon.content?.slice(0, 150)} />
//         <meta property="og:image" content={sermon.image} />
//         <meta property="og:type" content="article" />
//         <meta property="og:url" content={currentUrl} />
//         <link rel="canonical" href={currentUrl} />
//       </Helmet> */}

//       {/* Hero Section */}
//       <section className="relative h-[50vh] flex items-center justify-center text-center text-white">
//         <img
//           src={sermon.image}
//           alt={sermon.title}
//           className="absolute inset-0 w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-black bg-opacity-60" />
//         <div className="relative z-10 px-6">
//           <h1 className="text-4xl md:text-5xl font-bold">{sermon.title}</h1>
//         </div>
//       </section>

//       {/* Content */}
//       <section className="bg-white py-16 px-6 max-w-4xl mx-auto">
//         <p className="flex items-center gap-2 text-gray-500 text-sm mb-6">
//           <FaCalendarAlt className="text-[#C62828]" />
//           {formattedDate}
//         </p>

//         <p className="text-gray-700 leading-relaxed whitespace-pre-line mb-8">
//           {sermon.content}
//         </p>

//         {/* Audio Player */}
//         {sermon.audio && (
//           <div className="mb-6">
//             <h3 className="text-lg font-semibold mb-2">🎵 Listen to the sermon</h3>
//             <audio controls controlsList="nodownload" className="w-full">
//               <source src={sermon.audio} type="audio/mpeg" />
//               Your browser does not support the audio element.{" "}
//               <a href={sermon.audio} target="_blank" rel="noopener noreferrer" className="underline text-blue-600">
//                 Play in new tab
//               </a>
//             </audio>
//           </div>
//         )}

//         {/* PDF Download */}
//         {sermon.pdf && (
//           <button
//             onClick={handleDownloadPDF}
//             className="flex items-center gap-2 px-4 py-2 mb-8 bg-[#0B3D91] text-white rounded-lg hover:bg-[#072c6b] transition"
//           >
//             <FaDownload /> Download PDF
//           </button>
//         )}

//         <p className="text-gray-800 font-semibold mb-6">
//           ✍️ Author: <span className="text-[#0B3D91]">{sermon.author}</span>
//         </p>

//         {/* Share */}
//         <div className="flex items-center gap-4 mb-8">
//           <span className="font-semibold text-gray-700">Share:</span>
//           <button onClick={() => handleShare("facebook")} className="text-blue-600 hover:text-blue-800 text-xl" aria-label="Share on Facebook">
//             <FaFacebook />
//           </button>
//           <button onClick={() => handleShare("twitter")} className="text-blue-400 hover:text-blue-600 text-xl" aria-label="Share on Twitter">
//             <FaTwitter />
//           </button>
//           <button onClick={() => handleShare("whatsapp")} className="text-green-500 hover:text-green-700 text-xl" aria-label="Share on WhatsApp">
//             <FaWhatsapp />
//           </button>
//         </div>

//         {/* Like Button */}
//         <button
//           onClick={handleLike}
//           className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition ${
//             liked ? "bg-red-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
//           }`}
//         >
//           <FaHeart className={liked ? "text-white" : "text-red-600"} />
//           {liked ? "Liked" : "Like"} ({likes})
//         </button>
//       </section>
//     </div>
//   );
// }





















import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaCalendarAlt, FaFacebook, FaTwitter, FaWhatsapp, FaHeart, FaDownload } from "react-icons/fa";
import { db } from "../firebase/firebase";
import { doc, getDoc } from "firebase/firestore";

export default function ResourceDetail() {
  const { id } = useParams();
  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const fetchResource = async () => {
      try {
        const docRef = doc(db, "resources", id); // ✅ consistent
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setResource({ id: docSnap.id, ...docSnap.data() });
        } else {
          setResource(null);
        }
      } catch (error) {
        console.error("❌ Error fetching resource:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResource();
  }, [id]);

  if (loading) return <div className="p-10 text-center">⏳ Loading resource...</div>;
  if (!resource) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-bold text-red-600">Resource not found!</h2>
      </div>
    );
  }

  const formattedDate = resource.createdAt
    ? new Date(resource.createdAt.seconds * 1000).toDateString()
    : "No date";

  const currentUrl = `https://kingdomexpansionmovement.com/resources/${id}`;

  const handleShare = (platform) => {
    const url = encodeURIComponent(currentUrl);
    const text = encodeURIComponent(resource.title);

    if (navigator.share) {
      navigator.share({
        title: resource.title,
        text: resource.content?.slice(0, 100) || "Check out this resource!",
        url: currentUrl,
      }).catch((err) => console.warn("Share cancelled:", err));
      return;
    }

    let shareUrl = "";
    switch (platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
        break;
      case "whatsapp":
        shareUrl = `https://wa.me/?text=${text}%20${url}`;
        break;
      default:
        break;
    }
    if (shareUrl) window.open(shareUrl, "_blank", "noopener,noreferrer");
  };

  const handleLike = () => {
    setLikes(liked ? likes - 1 : likes + 1);
    setLiked(!liked);
  };

  const handleDownloadPDF = () => {
    if (!resource.pdf) return;
    const link = document.createElement("a");
    link.href = resource.pdf;
    link.download = resource.title.replace(/\s+/g, "_") + ".pdf";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center text-center text-white">
        <img
          src={resource.image}
          alt={resource.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-60" />
        <div className="relative z-10 px-6">
          <h1 className="text-4xl md:text-5xl font-bold">{resource.title}</h1>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-16 px-6 max-w-4xl mx-auto">
        <p className="flex items-center gap-2 text-gray-500 text-sm mb-6">
          <FaCalendarAlt className="text-[#C62828]" />
          {formattedDate}
        </p>

        <p className="text-gray-700 leading-relaxed whitespace-pre-line mb-8">
          {resource.content}
        </p>

        {/* Audio Player */}
        {resource.audio && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">🎵 Listen</h3>
            <audio controls controlsList="nodownload" className="w-full">
              <source src={resource.audio} type="audio/mpeg" />
              Your browser does not support the audio element.{" "}
              <a href={resource.audio} target="_blank" rel="noopener noreferrer" className="underline text-blue-600">
                Play in new tab
              </a>
            </audio>
          </div>
        )}

        {/* PDF Download */}
        {resource.pdf && (
          <button
            onClick={handleDownloadPDF}
            className="flex items-center gap-2 px-4 py-2 mb-8 bg-[#0B3D91] text-white rounded-lg hover:bg-[#072c6b] transition"
          >
            <FaDownload /> Download PDF
          </button>
        )}

        <p className="text-gray-800 font-semibold mb-6">
          ✍️ Author: <span className="text-[#0B3D91]">{resource.author}</span>
        </p>

        {/* Share */}
        <div className="flex items-center gap-4 mb-8">
          <span className="font-semibold text-gray-700">Share:</span>
          <button onClick={() => handleShare("facebook")} className="text-blue-600 hover:text-blue-800 text-xl" aria-label="Share on Facebook">
            <FaFacebook />
          </button>
          <button onClick={() => handleShare("twitter")} className="text-blue-400 hover:text-blue-600 text-xl" aria-label="Share on Twitter">
            <FaTwitter />
          </button>
          <button onClick={() => handleShare("whatsapp")} className="text-green-500 hover:text-green-700 text-xl" aria-label="Share on WhatsApp">
            <FaWhatsapp />
          </button>
        </div>

        {/* Like Button */}
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition ${
            liked ? "bg-red-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          <FaHeart className={liked ? "text-white" : "text-red-600"} />
          {liked ? "Liked" : "Like"} ({likes})
        </button>
      </section>
    </div>
  );
}
