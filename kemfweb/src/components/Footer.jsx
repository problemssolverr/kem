// Footer.jsx
import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left - About */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">About Us</h3>
          <p className="text-gray-400 text-sm">
            Dedicated to sharing the truth of the Gospel, uplifting sermons, and
            resources for spiritual growth in Christ.
          </p>
        </div>

        {/* Middle - Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/about" className="hover:text-blue-400 transition">
                🎧 About us
              </Link>
            </li>
            <li>
              <Link to="/resources" className="hover:text-blue-400 transition">
                📖 Resources
              </Link>
            </li>
            <li>
              <Link
                to="/request-prayer"
                className="hover:text-blue-400 transition"
              >
                ✉️ Request Prayers
              </Link>
            </li>
            <li>
              <Link
                to="https://chat.whatsapp.com/EhRqoBjUjO5FTiD4xc1iaV?mode=r_t"
                target="_blank"
                className="hover:text-blue-400 transition"
              >
                📩 Join Community
              </Link>
            </li>
          </ul>
        </div>

        {/* Right - Social Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a
              href="https://web.facebook.com/profile.php?id=61579758420954"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-white/10 hover:bg-blue-600 transition"
            >
              <FaFacebook className="w-5 h-5" />
            </a>
            {/* <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-white/10 hover:bg-blue-600 transition"
            >
              <FaTwitter className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-white/10 hover:bg-blue-600 transition"
            >
              <FaInstagram className="w-5 h-5" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-white/10 hover:bg-blue-600 transition"
            >
              <FaYoutube className="w-5 h-5" />
            </a>
            <a
              href="mailto:info@yourchurch.org"
              className="p-2 rounded-full bg-white/10 hover:bg-blue-600 transition"
            >
              <MdEmail className="w-5 h-5" />
            </a> */}
          </div>
        </div>
      </div>

      {/* Bottom - Copyright */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Kingdom Expansion Movement. All rights
        reserved.
      </div>
    </footer>
  );
};

export default Footer;
