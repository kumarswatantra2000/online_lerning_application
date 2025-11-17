
import React, { useState } from "react";
import ChatApp from "./Home/ChatApp";

const CarrerGuidence = () => {
  const [selected, setSelected] = useState(null);

  const courses = [
    { name: "Diploma Courses + Integrated AI", icon: "🎓" },
    { name: "School of AI", icon: "🤖" },
    { name: ".NET", icon: "💻" },
    { name: "Python", icon: "🐍" },
    { name: "Java", icon: "☕" },
    { name: "Software Testing", icon: "🧪" },
    { name: "Web Designing - Full Stack Development", icon: "🌐" },
    { name: "Programming Languages", icon: "📘" },
    { name: "Cloud Computing", icon: "☁️" },
    { name: "Salesforce", icon: "⚡" },
    { name: "CAD Training", icon: "📐" },
    { name: "Mobile Application Development", icon: "📱" },
    { name: "Network & Security", icon: "🔐" },
    { name: "Digital Marketing", icon: "📊" },
    { name: "MIS - Advanced Excel - BI Tools", icon: "📊" },
    { name: "ERP", icon: "📦" },
    { name: "Industrial Training", icon: "🏭" },
    { name: "Others", icon: "➕" },
  ];

  return (
    <div className="p-6 max-w-5xl mx-auto text-center">
      <h2 className="text-2xl font-bold mb-6">
        In Which Course You Are Interested In?
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {courses.map((course, index) => (
          <div
            key={index}
            onClick={() => setSelected(course.name)}
            className={`flex flex-col items-center justify-center border rounded-xl p-4 cursor-pointer shadow-sm transition 
              ${selected === course.name ? "bg-blue-100 border-blue-500" : "hover:bg-gray-100"}
            `}
          >
            <span className="text-3xl mb-2">{course.icon}</span>
            <p className="text-sm font-medium">{course.name}</p>
          </div>
        ))}
      </div>

      <button
        className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        onClick={() => alert(`You selected: ${selected || "Nothing"}`)}
      >
        Next
      </button>
      <ChatApp />
    </div>
  );
};

export default CarrerGuidence;