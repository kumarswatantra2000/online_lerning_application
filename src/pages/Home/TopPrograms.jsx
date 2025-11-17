import React from "react";

const programs = [
  {
    title: "MERN STACK + GEN AI",
    img: "https://admin.ducatindia.com/course/1739790191984mern-removebg-preview%20(1).png",
  },
  {
    title: "CYBER SECURITY + GEN AI",
    img: "https://admin.ducatindia.com/course/1707561125125Cyber%20Security.png",
  },
  {
    title: "JAVA EXPERT",
    img: "https://admin.ducatindia.com/course/1709033901773Java.png",
  },
  {
    title: "ADVANCE DIGITAL MARKETING",
    img: "https://admin.ducatindia.com/course/1721644964282Digital%20Marketing.png",
  },
  {
    title: "UI & UX",
    img: "https://admin.ducatindia.com/course/1751706954203ChatGPT%20Image%20Jul%201%2C%202025%2C%2012_30_47%20PM.png",
  },
  {
    title: ".NET",
    img: "https://admin.ducatindia.com/course/1718714811576dot-net-png.png",
  },
  {
    title: "JAVA FULL STACK DEVELOPER + GEN AI",
    img: "https://admin.ducatindia.com/course/1709033964060Java.png",
  },
  {
    title: "DATA SCIENCE PROFESSIONAL TRAINING",
    img: "https://admin.ducatindia.com/course/1707559465273Data%20Science%20Training%20in%20Delhi.png",
  },
  {
    title: "PYTHON TRAINING COURSE",
    img: "https://admin.ducatindia.com/course/1710312728346Python.png",
  },
  {
    title: "BUSINESS ANALYTICS",
    img: "https://admin.ducatindia.com/course/1709621420973Business%20Analytics.png",
  },
  {
    title: "AWS PROFESSIONAL TRAINING",
    img: "https://admin.ducatindia.com/course/1729665262800aws.png",
  },
  {
    title: "SOFTWARE TESTING COURSE",
    img: "https://admin.ducatindia.com/course/1729665153790software%20Testing.png",
  },
  {
    title: "DATA ANALYTICS USING PYTHON",
    img: "https://admin.ducatindia.com/course/1707559446250Data%20Analytics%20Using%20Python.png",
  },
  {
    title: "GENERATIVE AI",
    img: "https://admin.ducatindia.com/course/17337437858871712321102440Generative%20Ai(1).png",
  },
  {
    title: "POWER BI",
    img: "https://admin.ducatindia.com/course/1709096257414Power%20BI.png",
  },
  {
    title: "AUTOCAD",
    img: "https://admin.ducatindia.com/course/1709383439715AutoCAD.png",
  },
];

const TopPrograms = () => {
  return (
    <div className="container mx-auto py-8 px-4">
      {/* Heading */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold border-b-4 border-orange-400 inline-block pb-2">
          Explore Top Programs
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {programs.map((course, i) => (
          <ExploreCourses course={course} key={i} />
        ))}
      </div>
    </div>
  );
};

export default TopPrograms;

const ExploreCourses = ({ course }) => {
  return (
    <div className="top-program-item bg-white shadow-md rounded-xl flex flex-col items-center justify-center p-4 hover:shadow-lg transition-shadow duration-300 cursor-pointer">
      {/* Image */}
      <div className="one mb-3">
        <img
          src={course.img}
          alt={course.title}
          className="w-[70px] h-[70px] object-contain"
        />
      </div>
      {/* Title */}
      <div className="related-course-name text-center">
        <strong className="text-gray-800 text-sm">{course.title}</strong>
      </div>
    </div>
  );
};

// <section id="exploreSection" className="py-8">
//       <div className="max-w-7xl mx-auto px-4">
//         {/* Section Header */}
//         <div className="flex justify-between items-center mb-6">
//           <h1 className="text-2xl font-bold text-gray-800">
//             Explore Top Programs
//           </h1>
//           <span></span>
//         </div>

//         {/* Programs Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//           {programs.map((program, index) => (
//             <div
//               key={index}
//               className="bg-white text-center p-5 shadow-sm rounded-xl border hover:shadow-lg transition"
//             >
//               <div className="flex justify-center mb-3">
//                 <img
//                   src={program.img}
//                   alt={program.title}
//                   className="w-20 h-20 object-contain"
//                   loading="lazy"
//                 />
//               </div>
//               <h2 className="text-base font-semibold">{program.title}</h2>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
