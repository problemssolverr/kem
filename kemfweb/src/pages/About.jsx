// pages/About.jsx
import React from "react";
import Slider from "react-slick";

// slick-carousel styles
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const teamMembers = [
  {
    name: "Evangelist Timothy Iwe",
    role: "Team Lead",
    image: "/tim.jpg",
  },
  {
    name: "Team Leaders",
    role: "Mission Coordinator",
    image: "/team.jpeg",
  },
  {
    name: "Evangelist Timothy Iwe",
    role: "Team Lead",
    image: "/tim.jpg",
  },
  {
    name: "Team Leaders",
    role: "Mission Coordinator",
    image: "/team.jpeg",
  },
];

const About = () => {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="bg-gray-50 text-gray-800">
      {/* History */}
      <section className="py-12">
        <h2 className="bg-blue-600 text-white text-2xl font-bold px-6 mt-5 py-3 rounded-lg block mx-auto text-center w-fit">
          Our History
        </h2>
        <div className="mt-6 max-w-4xl mx-auto px-6 space-y-6 bg-gray-800 text-gray-200 p-6 rounded-lg">
          <div>
            <h3 className="text-xl font-semibold text-blue-400 mb-2">
              The Birth of the Prayer Community
            </h3>
            <p className="leading-relaxed text-left">
              In 2023, what began as a small gathering of believers with a
              burning desire to seek God in prayer has grown into a thriving
              online community. They came together with one mission: to call
              upon the Lord in unity, believing His Word that says,{" "}
              <i>
                “Call unto me, and I will answer thee…” (Jeremiah 33:3)
              </i>
              .
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-blue-400 mb-2">
              Growth and Expansion
            </h3>
            <p className="leading-relaxed text-left">
              Over time, more people joined, drawn by the power of prayer and
              the testimonies of answered petitions, creating a space where
              believers from different nations and backgrounds could unite in
              prayer without borders.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-blue-400 mb-2">
              Testimonies of God’s Faithfulness
            </h3>
            <p className="leading-relaxed text-left">
              Through this community, countless lives have been touched. Many
              have testified of healing from sickness, freedom from depression,
              restored marriages, academic success, and breakthroughs in their
              careers. Spiritual problems that once weighed heavily on people
              were lifted as God answered prayers.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-blue-400 mb-2">
              A Community of Faith
            </h3>
            <p className="leading-relaxed text-left">
              Beyond answered requests, the group has become a spiritual family.
              Members encourage one another, share the Word, fast together, and
              intercede for nations. It has become more than just a prayer
              meeting, it is now a movement of faith, hope, and revival.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-blue-400 mb-2">
              Looking Ahead
            </h3>
            <p className="leading-relaxed text-left">
              As we look to the future, the vision is clear: to continue
              spreading the fire of prayer, raising intercessors, and
              establishing a global network of believers who will stand in the
              gap. The community is committed to growth, charity, and reaching
              more souls for Christ.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-12 bg-white">
        <h2 className="bg-blue-600 text-white text-2xl font-bold px-6 mt-5 py-3 rounded-lg block mx-auto text-center w-fit">
          Our Mission
        </h2>
        <div className="mt-6 max-w-4xl mx-auto px-6 bg-gray-800 text-gray-200 p-6 rounded-lg">
          <p className="leading-relaxed text-left">
            "Equipping individuals with spiritual and practical tools to thrive,
            through mentorship, skill-building workshops, and career guidance,
            while engaging diverse communities and navigating complex issues
            through a biblical lens." This is a dynamic mission effort focused
            on holistic growth in faith, professional skills, real-world
            exposure, and understanding today's challenges.
            <br />
            <br />
            Our goal is to grow Minds, help in Building the Future. We aim at
            equipping individuals with the tools they need to thrive spiritually
            and practically.
            <br />
            <br />
            We are also interested in Mentorship, skill-building workshops, and
            career guidance. We will always create opportunities to engage with
            diverse communities. We desire to help many to understand REALITIES
            in current events, ethical dilemmas, and navigating a complex world
            through a biblical lens.
            <br />
            <br />
            Inspired by 2 Corinthians 10:15 - "Our hope is that, as your faith
            continues to grow, our area of activity among you will greatly
            expand," we believe in empowering you to reach your full potential
            in Christ.
          </p>
        </div>
      </section>

      {/* Vision */}
      <section className="py-12">
        <h2 className="bg-blue-600 text-white text-2xl font-bold px-6 mt-5 py-3 rounded-lg block mx-auto text-center w-fit">
          Our Vision
        </h2>
        <div className="mt-6 max-w-4xl mx-auto px-6 bg-gray-800 text-gray-200 p-6 rounded-lg">
          <p className="leading-relaxed text-left">
            "Empowering faith-filled individuals to impact their world for
            Christ, restoring New Testament Christianity in this generation."
          </p>
        </div>
      </section>

      {/* Team (Carousel) */}
      <section className="py-12 bg-gray-900">
        <h2 className="bg-blue-600 text-white text-2xl font-bold px-6 py-3 rounded-lg block mx-auto text-center w-fit">
          Meet Our Team
        </h2>
        <div className="mt-10 max-w-6xl mx-auto px-6">
          <Slider {...sliderSettings}>
            {teamMembers.map((member, idx) => (
              <div key={idx} className="px-3">
                <div className="bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4 text-center">
                    <h3 className="text-lg font-semibold text-blue-400">
                      {member.name}
                    </h3>
                    <p className="text-sm text-gray-300">{member.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>
    </div>
  );
};

export default About;
