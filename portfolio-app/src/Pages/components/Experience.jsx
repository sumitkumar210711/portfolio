import React from "react";

const Experience = () => {
  const experiences = [
    {
      company: "Coding Pro",
      duration: "August 2026 – Present",
      role: "Assistant Professor – Full-Stack Development",
      responsibilities: [
        "Teach Engineering students AI/ML, Front-end, backend and full-stack development through lectures, practical labs, and hands-on coding sessions.",
        "Deliver Node.js, Express.js, REST APIs, asynchronous programming, file handling, and database-related concepts.",
        "Guide students in practical implementation, debugging, API development, and application-building exercises.",
      ],
    },
    {
      company: "NxtWave Disruptive Technologies Private Limited",
      duration: "June 2025 - August 2025",
      role: "Software Development Instructor (MERN Stack)",
      responsibilities: [
        "Mentor and instruct students in Full-Stack MERN Development and Data Structures and Algorithms.",
        "Teach React.js, Node.js, Express.js, MongoDB, JavaScript (ES6), REST APIs, and database concepts through live sessions and project-based learning.",
        "Review student code, debug applications, and provide feedback on clean coding practices, Git workflows, API integration, and application architecture.",
      ],
    },
    {
      company: "NestBotics Pvt. Ltd.",
      duration: "June 2024 - May 2025",
      role: "Full Stack Developer",
      responsibilities: [
        "Engineered responsive user interfaces with React.js, Tailwind CSS, and Material-UI, ensuring modular component architecture and efficient state management.",
        "Developed REST APIs using Node.js and Express.js, implementing routing, request validation, and robust server-side logic.",
        "Integrated and configured both MySQL and MongoDB databases, executing complex queries, joins, and schema creation.",
      ],
    },
  ];

  return (
    <div className="container mx-auto px-6">
      <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text">
        Professional Experience
      </h2>

      <div className="max-w-4xl mx-auto space-y-10">
        {experiences.map((exp, expIndex) => (
          <div
            key={expIndex}
            className="relative p-6 bg-gray-900 rounded-xl shadow-xl transition-all duration-300 hover:shadow-purple-500/25 hover:-translate-y-1"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
              <h3 className="text-2xl font-bold text-white">{exp.company}</h3>
              <span className="text-purple-400 font-medium">{exp.duration}</span>
            </div>

            <h4 className="text-xl text-gray-300 mb-4">{exp.role}</h4>

            <ul className="space-y-3 text-gray-300">
              {exp.responsibilities.map((responsibility, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 transition-all duration-300 hover:translate-x-2"
                >
                  <span className="text-purple-400 mt-1.5">•</span>
                  {responsibility}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;