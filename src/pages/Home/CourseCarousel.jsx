import React, { useState } from "react";

const CourseCarousel = () => {
  const courses = [
    {
      name: "PYTHON TRAINING COURSE",
      url: "/pythontraining",
      image: "https://admin.ducatindia.com/course/1710312728346Python.png",
      reviews: 13906,
      duration: "2.5 Months",
      eligibility: "Any Graduation",
      brochure:
        "https://admin.ducatindia.com/course/1736775044615Python training.pdf",
    },
    {
      name: "BUSINESS ANALYTICS",
      url: "/business-analytics",
      image:
        "https://admin.ducatindia.com/course/1709621420973Business Analytics.png",
      reviews: 14829,
      duration: "4 Months",
      eligibility: "Any Graduate",
      brochure:
        "https://admin.ducatindia.com/course/1736775081240Business Analytics.pdf",
    },
    {
      name: "AWS PROFESSIONAL TRAINING",
      url: "/aws-professional-training",
      image: "https://admin.ducatindia.com/course/1729665262800aws.png",
      reviews: 10011,
      duration: "3 Months",
      eligibility: "Any Graduate",
      brochure: "https://admin.ducatindia.com/course/1736775125233AWS.pdf",
    },
    {
      name: "SOFTWARE TESTING COURSE",
      url: "/sqttraining",
      image:
        "https://admin.ducatindia.com/course/1729665153790software Testing.png",
      reviews: 10031,
      duration: "4 Months",
      eligibility: "Any Graduate",
      brochure:
        "https://admin.ducatindia.com/course/1736601321608Manual + Selenium.pdf",
    },
    {
      name: "DATA ANALYTICS USING PYTHON",
      url: "/dataanalyticsusingpython",
      image:
        "https://admin.ducatindia.com/course/1707559446250Data Analytics Using Python.png",
      reviews: 10208,
      duration: "6 Months",
      eligibility: "Any Graduation",
      brochure:
        "https://admin.ducatindia.com/course/1736775218207Data Analytics Using Python.pdf",
    },
    {
      name: "GENERATIVE AI",
      url: "/generative-ai",
      image:
        "https://admin.ducatindia.com/course/17337437858871712321102440Generative Ai(1).png",
      reviews: 13481,
      duration: "7-8 Months",
      eligibility: "Any Graduate",
      brochure:
        "https://admin.ducatindia.com/course/1736775328866Generative AI (1).pdf",
    },
    {
      name: "POWER BI",
      url: "/powerbitraininginnoida",
      image: "https://admin.ducatindia.com/course/1709096257414Power BI.png",
      reviews: 10744,
      duration: "3 Months",
      eligibility: "Any Graduate",
      brochure:
        "https://admin.ducatindia.com/course/1736601487187Power BI Training.pdf",
    },
    {
      name: "AUTOCAD",
      url: "/autocadtraining",
      image: "https://admin.ducatindia.com/course/1709383439715AutoCAD.png",
      reviews: 14084,
      duration: "4 Months",
      eligibility: "Any Graduate",
      brochure: "https://admin.ducatindia.com/course/1736775435012AutoCad.pdf",
    },
    {
      name: "MERN STACK + GEN AI",
      url: "/merntraining",
      image:
        "https://admin.ducatindia.com/course/1739790191984mern-removebg-preview (1).png",
      reviews: 9300,
      duration: "4 Months",
      eligibility: "B.tech, BCA,",
      brochure: "https://admin.ducatindia.com/course/1741171215605Mern.pdf",
    },
    {
      name: "CYBER SECURITY + GEN AI",
      url: "/cyber-security-training-course-in-noida",
      image:
        "https://admin.ducatindia.com/course/1707561125125Cyber Security.png",
      reviews: 13058,
      duration: "6 Months",
      eligibility: "Any Graduation",
      brochure:
        "https://admin.ducatindia.com/course/1736600502967Cyber Security.pdf",
    },
    {
      name: "JAVA EXPERT",
      url: "/best-java-training-in-noida",
      image: "https://admin.ducatindia.com/course/1709033901773Java.png",
      reviews: 11426,
      duration: "6 Months",
      eligibility: "BCA, BSc & B.Tech",
      brochure:
        "https://admin.ducatindia.com/course/1736774722776Java expert.pdf",
    },
    {
      name: "ADVANCE DIGITAL MARKETING",
      url: "/advance-digital-marketing-course",
      image:
        "https://admin.ducatindia.com/course/1721644964282Digital Marketing.png",
      reviews: 10612,
      duration: "6 Months",
      eligibility: "Any Graduate",
      brochure:
        "https://admin.ducatindia.com/course/1736602298718Advanced Digital Marketing.pdf",
    },
    {
      name: "UI & UX",
      url: "/ui-ux-design-course",
      image:
        "https://admin.ducatindia.com/course/1751706954203ChatGPT Image Jul 1, 2025, 12_30_47 PM.png",
      reviews: 9470,
      duration: "6 Months",
      eligibility: "Any Graduate",
      brochure:
        "https://admin.ducatindia.com/course/1736774903488UI UX Design.pdf",
    },
    {
      name: ".NET",
      url: "/dotnetraining",
      image: "https://admin.ducatindia.com/course/1718714811576dot-net-png.png",
      reviews: 10599,
      duration: "4 Months",
      eligibility: "Any Graduate",
      brochure:
        "https://admin.ducatindia.com/course/1736600964144Dotnet FullStack with GenAI Integration.pdf",
    },
    {
      name: "JAVA FULL STACK DEVELOPER + GEN AI",
      url: "/javafullstackdeveloper",
      image: "https://admin.ducatindia.com/course/1709033964060Java.png",
      reviews: 14971,
      duration: "6 Months",
      eligibility: "Any Graduate",
      brochure: "https://admin.ducatindia.com/course/1741167084871Java.pdf",
    },
    {
      name: "DATA SCIENCE PROFESSIONAL TRAINING",
      url: "/data-science-professional-training",
      image:
        "https://admin.ducatindia.com/course/1707559465273Data Science Training in Delhi.png",
      reviews: 14284,
      duration: "8 Months",
      eligibility: "BCA, B.Tech, CS",
      brochure:
        "https://admin.ducatindia.com/course/1736601087981Data Analytics professional.pdf",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % courses.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + courses.length) % courses.length
    );
  };

  const visibleCourses = [
    courses[currentIndex],
    courses[(currentIndex + 1) % courses.length],
    courses[(currentIndex + 2) % courses.length],
    courses[(currentIndex + 3) % courses.length],
  ];

  const renderStarRating = () => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(<i key={i} className="fa fa-star text-yellow-500"></i>);
    }
    return stars;
  };

  return (
    <div className="bg-white py-12 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="text-left py-2 text-4xl font-semibold text-gray-800">
          Find the Right Course for You
        </h2>
        <div
          className="mt-8 flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * (100 / 4)}%)` }}
        >
          {courses.map((course, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-full sm:w-1/2 lg:w-1/4 p-4"
            >
              <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 flex flex-col items-center text-center h-full">
                <div className="relative mb-4">
                  <img
                    src={course.image}
                    alt={course.name}
                    className="w-20 h-20 rounded-full border-4 border-yellow-500 object-cover"
                  />
                  <div className="absolute bottom-0 right-0 p-1 bg-yellow-500 rounded-full text-white text-xs font-bold -mb-2">
                    {renderStarRating()}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-1">
                  <a
                    href={course.url}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {course.name}
                  </a>
                </h3>
                <p className="text-gray-600 text-sm mb-2">
                  <b>{course.reviews}</b> Reviews
                </p>
                <div className="flex-grow w-full text-left mt-2">
                  <p className="text-gray-700 text-sm mb-1">
                    <span className="font-semibold">Duration:</span>{" "}
                    {course.duration}
                  </p>
                  <p className="text-gray-700 text-sm mb-1">
                    <span className="font-semibold">Eligibility:</span>{" "}
                    {course.eligibility}
                  </p>
                </div>
                <a
                  href={course.brochure}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center w-full px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <i className="fa fa-download mr-2"></i> Download Brochure
                </a>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={handlePrev}
          className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors z-10"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-gray-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <button
          onClick={handleNext}
          className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors z-10"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-gray-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CourseCarousel;
