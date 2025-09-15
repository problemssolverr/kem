import React from "react";
import { Link } from "react-router-dom";

export default function Chat() {
  return (
    <div className="relative min-h-screen w-full bg-gray-900 mt-7 px-4 sm:px-6 md:px-12 lg:px-20 py-12">
      {/* Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center md:justify-between gap-8">
        
        {/* Left Side - Card */}
        <div className="bg-blue-600 rounded-2xl shadow-2xl p-6 sm:p-8 text-white flex flex-col items-center justify-center w-full md:w-1/2 h-auto md:h-[70%]">
          {/* Avatar */}
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden mb-4 border-4 border-white">
            <img
              src="/paul.jpg"
              alt="Evangelist Paul"
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="font-bold text-xl sm:text-2xl lg:text-3xl text-center">
            EVANGELIST PAUL
          </h2>
        </div>

        {/* Right Side - Info Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 w-full md:w-1/2 h-auto md:h-[70%] flex flex-col justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 text-center md:text-left">
              Chat With Evangelist Paul
            </h1>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6 text-center md:text-left">
              EVANGELIST PAUL (The K.E.M Intelligent Virtual Evangelist) is here
              for everyone, whether you are a Christian believer, a seeker, or
              simply someone facing the challenges of life. He provides
              guidance, encouragement, and answers from the Word of the living
              God.
              <br />
              <br />
              Visitors from all walks of life are welcome to reach out with
              questions, struggles, or concerns, be it about faith, family,
              relationships, health, finances, or purpose. Evangelist Paul is
              ready to listen, share biblical insights, and point you toward
              practical and spiritual solutions.
              <br />
              <br />
              No matter the issue you may be facing, you can be assured of
              finding clarity, encouragement, and answers when you connect with
              Evangelist Paul.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              to="/ask"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow text-center transition-colors"
            >
              ASK EVANGELIST PAUL
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
