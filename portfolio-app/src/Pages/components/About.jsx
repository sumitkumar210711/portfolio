import React from "react";
import profileImage from '../../assets/Profile/sumitProfile.png';

const About = () => {
  return (
    <div className="container mx-auto px-6 py-10">
      <h2 className="text-4xl font-bold mb-12 mt-4 text-center bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text">
        About Me
      </h2>

      <div className="lg:pl-[100px] grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6 text-lg text-gray-300 lg:pt-16">

          <p className="transition-all duration-500 delay-100">
            Hello! I'm <span className="font-semibold text-white">Sumit Kumar</span>, a{" "}
            <span className="text-purple-400">Software Development and Technical Education Professional</span>{" "}
            with a strong foundation in Full-Stack Development, the MERN Stack, and modern web technologies,
            including React.js, JavaScript, TypeScript, Node.js, Express.js, MongoDB, and RESTful APIs.
          </p>

          <p className="transition-all duration-500 delay-200">
            I am currently an{" "}
            <span className="text-purple-400">Assistant Professor – Full-Stack Development at Coding Pro</span>,
            teaching engineering students AI/ML, frontend, backend, and full-stack development through
            lectures, practical labs, and hands-on coding. Previously, I worked as a Software Development
            Instructor (MERN Stack) at NxtWave and a Full Stack Developer at NestBotics Pvt. Ltd.
          </p>

          <p className="transition-all duration-500 delay-300">
            I hold an <span className="text-purple-400">M.Tech in Artificial Intelligence and Data Science</span>{" "}
            from VIT Bhopal University, along with an MCA from ABES Engineering College and a BCA from CCS
            University, focusing on bridging industry practices with academic learning through hands-on,
            project-based implementation.
          </p>

          <p className="transition-all duration-500 delay-400">
            I enjoy building scalable applications, solving complex problems, and mentoring developers in
            clean coding practices, API design, and modern architectures.
          </p>

          <p className="text-lg font-semibold text-white">
            🚀 Let’s connect and build innovative products together!
          </p>

        </div>

        {/* Profile Section */}
        <div className="relative mb-1">
          <div className="mb-24 rounded-2xl overflow-hidden transition-transform duration-500 hover:scale-105">
            <img
              src={profileImage}
              alt="Profile"
              className="object-cover lg:w-[350px] lg:h-[400px] transition-transform duration-500 hover:scale-110"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;