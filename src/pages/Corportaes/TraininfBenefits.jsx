import React from "react";

const benefits = [
  {
    title: "Changing Administration",
    description:
      "Employees can quickly adapt to changes in their working atmosphere and stay aligned with company objectives.",
    icon: "👥",
  },
  {
    title: "Grow your skills",
    description:
      "We bridge the skills gap for industries, building future-ready workforces.",
    icon: "🤝",
  },
  {
    title: "Return on Investment (ROI)",
    description:
      "Training increases revenue and prepares staff for leadership positions.",
    icon: "📈",
  },
  {
    title: "Acquire personality",
    description:
      "Having the skills and know-how to stand out from the crowd and finish your assignment more quickly.",
    icon: "🌟",
  },
  {
    title: "Project-based Learning",
    description:
      "We combine theoretical knowledge with practical application through project-based learning.",
    icon: "🧪",
  },
  {
    title: "Crack Certification Exams",
    description:
      "Most employees receiving our assistance can pass the global certification exam on the first attempt.",
    icon: "📜",
  },
  {
    title: "100% Assistance",
    description:
      "We provide constant assistance to answer your queries at any place with professional help.",
    icon: "💬",
  },
  {
    title: "Training Certification",
    description:
      "After completing the training program, you will receive a course completion certificate recognized worldwide.",
    icon: "🎓",
  },
];

const TrainingBenefits = () => {
  return (
    <div className="bg-white p-6 sm:p-10 max-w-7xl mx-auto">
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit, index) => (
          <div
            key={index}
            className="border rounded-lg p-6 shadow hover:shadow-lg transition duration-300"
          >
            <div className="text-blue-600 text-3xl mb-3">{benefit.icon}</div>
            <h3 className="text-orange-500 font-semibold text-lg mb-2">
              {benefit.title}
            </h3>
            <p className="text-gray-700 text-sm">{benefit.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrainingBenefits;
