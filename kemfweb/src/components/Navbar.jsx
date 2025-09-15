// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

// export default function Navbar() {
//   const [open, setOpen] = useState(false);

//   const navItems = [
//     { name: "About Us", to: "/about" },
//     { name: "Resources", to: "/resources" },
//     {
//       name: "Join Our Prayer Community",
//       to: "https://chat.whatsapp.com/EhRqoBjUjO5FTiD4xc1iaV?mode=r_t",
//       external: true,
//     },
//   ];

//   return (
//     <nav className="fixed top-0 w-full bg-[#166534] text-white shadow-md z-50 pt-12">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* ✅ Logo */}
//           <Link to="/" className="flex items-center space-x-2">
//             <span className="text-lg md:text-xl font-bold tracking-wide text-[#F5F5DC] hover:text-[#60A5FA] transition-colors">
//               K.E.M
//             </span>
//           </Link>

//           {/* ✅ Desktop Nav */}
//           <div className="hidden md:flex flex-1 justify-center space-x-6">
//             {navItems.map((item) =>
//               item.external ? (
//                 <a
//                   key={item.to}
//                   href={item.to}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="hover:text-[#60A5FA] transition-colors"
//                 >
//                   {item.name}
//                 </a>
//               ) : (
//                 <Link
//                   key={item.to}
//                   to={item.to}
//                   className="hover:text-[#60A5FA] transition-colors"
//                 >
//                   {item.name}
//                 </Link>
//               )
//             )}
//           </div>

//           {/* ✅ Desktop Buttons */}
//           <div className="hidden md:flex">
//             <Link
//               to="/request-prayer"
//               className="ml-6 bg-[#D97706] hover:bg-[#b45309] text-white font-semibold px-4 py-2 rounded-lg transition-colors"
//             >
//               Request Prayer
//             </Link>
//             <Link
//               to="/chat-room"
//               className="ml-4 bg-[#D97706] hover:bg-[#b45309] text-white font-semibold px-4 py-2 rounded-lg transition-colors"
//             >
//               Chat Room
//             </Link>
//           </div>

//           {/* ✅ Mobile Menu Button */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setOpen(!open)}
//               aria-label="Toggle Menu"
//               className="p-2 rounded-md hover:bg-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#FBBF24]"
//             >
//               {open ? (
//                 <HiOutlineX className="w-6 h-6" />
//               ) : (
//                 <HiOutlineMenu className="w-6 h-6" />
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* ✅ Mobile Dropdown */}
//       <div
//         className={`md:hidden bg-[#166534] overflow-hidden transition-all duration-300 ${
//           open ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
//         }`}
//       >
//         <div className="px-4 pb-4 space-y-2">
//           {navItems.map((item) =>
//             item.external ? (
//               <a
//                 key={item.to}
//                 href={item.to}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="block py-2 px-3 rounded-lg hover:bg-[#D97706] hover:text-white"
//                 onClick={() => setOpen(false)}
//               >
//                 {item.name}
//               </a>
//             ) : (
//               <Link
//                 key={item.to}
//                 to={item.to}
//                 className="block py-2 px-3 rounded-lg hover:bg-[#D97706] hover:text-white"
//                 onClick={() => setOpen(false)}
//               >
//                 {item.name}
//               </Link>
//             )
//           )}

//           {/* ✅ Mobile Buttons */}
//           <Link
//             to="/request-prayer"
//             className="block w-full text-center bg-[#D97706] hover:bg-[#b45309] text-white font-semibold px-4 py-2 rounded-lg transition-colors"
//             onClick={() => setOpen(false)}
//           >
//             Request Prayer
//           </Link>
//           <Link
//             to="/chat-room"
//             className="block w-full text-center bg-[#D97706] hover:bg-[#b45309] text-white font-semibold px-4 py-2 rounded-lg transition-colors"
//             onClick={() => setOpen(false)}
//           >
//             Chat Room
//           </Link>
//         </div>
//       </div>
//     </nav>
//   );
// }













import { useState } from "react";
import { Link } from "react-router-dom";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "About Us", to: "/about" },
    { name: "Resources", to: "/resources" },
    {
      name: "Join Our Prayer Community",
      to: "https://chat.whatsapp.com/EhRqoBjUjO5FTiD4xc1iaV?mode=r_t",
      external: true,
    },
  ];

  return (
    <nav className="fixed top-0 w-full bg-blue-600 text-white shadow-md z-50 font-sans pt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* ✅ Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-lg md:text-xl font-extrabold tracking-wide text-white hover:text-gray-200 transition-colors">
              K.E.M
            </span>
          </Link>

          {/* ✅ Desktop Nav */}
          <div className="hidden md:flex flex-1 justify-center space-x-8 text-base font-medium">
            {navItems.map((item) =>
              item.external ? (
                <a
                  key={item.to}
                  href={item.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gray-200 transition-colors"
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.to}
                  to={item.to}
                  className="hover:text-gray-200 transition-colors"
                >
                  {item.name}
                </Link>
              )
            )}
          </div>

          {/* ✅ Desktop Buttons */}
          <div className="hidden md:flex">
            <Link
              to="/request-prayer"
              className="ml-6 bg-white text-gray-900 font-semibold px-5 py-2 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Request Prayer/Counselling
            </Link>
            <Link
              to="/chat-room"
              className="ml-4 bg-white text-gray-900 font-semibold px-5 py-2 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Chat Room
            </Link>
          </div>

          {/* ✅ Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle Menu"
              className="p-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-white"
            >
              {open ? (
                <HiOutlineX className="w-6 h-6" />
              ) : (
                <HiOutlineMenu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ✅ Mobile Dropdown */}
      <div
        className={`md:hidden bg-blue-600 overflow-hidden transition-all duration-300 ${
          open ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-4 space-y-2 text-base font-medium">
          {navItems.map((item) =>
            item.external ? (
              <a
                key={item.to}
                href={item.to}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-2 px-3 rounded-lg hover:bg-blue-700 hover:text-white"
                onClick={() => setOpen(false)}
              >
                {item.name}
              </a>
            ) : (
              <Link
                key={item.to}
                to={item.to}
                className="block py-2 px-3 rounded-lg hover:bg-blue-700 hover:text-white"
                onClick={() => setOpen(false)}
              >
                {item.name}
              </Link>
            )
          )}

          {/* ✅ Mobile Buttons */}
          <Link
            to="/request-prayer"
            className="block w-full text-center bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
            onClick={() => setOpen(false)}
          >
            Request Prayer/Counselling
          </Link>
          <Link
            to="/chat-room"
            className="block w-full text-center bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
            onClick={() => setOpen(false)}
          >
            Chat Room
          </Link>
        </div>
      </div>
    </nav>
  );
}

