import { useEffect, useState } from "react";

const upcomingBatches = [
  {
    course: "AUTOCAD",
    link: "/autocadtraining",
    branch: "Noida Sector 16",
    startDate: "06-09-2025",
    image: "https://admin.ducatindia.com/course/1709383439715AutoCAD.png",
  },
  {
    course: "AZURE Training in Delhi",
    link: "/azure-training-course-in-delhi",
    branch: "Noida Sector 16",
    startDate: "06-09-2025",
    image:
      "https://admin.ducatindia.com/course/1707549240526Azure%20Training%20in%20Delhi.png",
  },
  {
    course: "ADVANCE DIGITAL MARKETING",
    link: "/advance-digital-marketing-course",
    branch: "Sector 63, Noida",
    startDate: "06-09-2025",
    image:
      "https://admin.ducatindia.com/course/1707550444075Advanced%20Digital%20Marketing.png",
  },
  {
    course: "DATA SCIENCE & ML USING PYTHON",
    link: "/datasciencemlusingpython",
    branch: "Sector 63, Noida",
    startDate: "06-09-2025",
    image:
      "https://admin.ducatindia.com/course/1709718315354Data%20Science1.jpg",
  },
  {
    course: "AUTOCAD",
    link: "/autocadtraining",
    branch: "Pitampura",
    startDate: "06-09-2025",
    image: "https://admin.ducatindia.com/course/1709383439715AutoCAD.png",
  },
  {
    course: "CCNA",
    link: "/ccnatraining",
    branch: "Ghaziabad",
    startDate: "06-09-2025",
    image: "https://admin.ducatindia.com/course/1709385487931CCNA%20Logo.png",
  },
  {
    course: "CYBER SECURITY",
    link: "/cyber-security-training-course-in-noida",
    branch: "",
    startDate: "06-09-2025",
    image:
      "https://admin.ducatindia.com/course/1707561125125Cyber%20Security.png",
  },
  {
    course: "CYBER SECURITY",
    link: "/cyber-security-training-course-in-noida",
    branch: "Gurugram",
    startDate: "06-09-2025",
    image:
      "https://admin.ducatindia.com/course/1707561125125Cyber%20Security.png",
  },
  {
    course: "PYTHON FULL STACK DEVELOPER",
    link: "/pythonanddjangotraining",
    branch: "Pitampura",
    startDate: "06-09-2025",
    image: "https://admin.ducatindia.com/course/1709037098542Python.png",
  },
  {
    course: "PHP FULL STACK",
    link: "/advancephptraining",
    branch: "Noida Sector 16",
    startDate: "06-09-2025",
    image:
      "https://admin.ducatindia.com/course/1709360610494PHP%20FULL%20STACK.png",
  },
  {
    course: "WEB DESIGNING",
    link: "/webdesigntraining",
    branch: "Sector 63, Noida",
    startDate: "06-09-2025",
    image:
      "https://admin.ducatindia.com/course/1709034950267WEB%20DESIGNING1.png",
  },
  {
    course: "JAVA FULL STACK DEVELOPER",
    link: "/javafullstackdeveloper",
    branch: "South Ex.",
    startDate: "06-09-2025",
    image: "https://admin.ducatindia.com/course/1709033964060Java.png",
  },
  {
    course: "DATA ANALYTICS FOR PROFESSIONAL",
    link: "/data-analytics-for-professional",
    branch: "Pitampura",
    startDate: "06-09-2025",
    image:
      "https://admin.ducatindia.com/course/1709033804075Data%20Analytics.jpg",
  },
  {
    course: ".NET FULL STACK",
    link: "/.net-fullstack",
    branch: "South Ex.",
    startDate: "06-09-2025",
    image: "https://admin.ducatindia.com/course/1709793798546Dot%20Net.png",
  },
  {
    course: "JAVA FULL STACK DEVELOPER",
    link: "/javafullstackdeveloper",
    branch: "Ghaziabad",
    startDate: "06-09-2025",
    image: "https://admin.ducatindia.com/course/1709033964060Java.png",
  },
  {
    course: "PYTHON FULL STACK DEVELOPER",
    link: "/pythonanddjangotraining",
    branch: "",
    startDate: "06-09-2025",
    image: "https://admin.ducatindia.com/course/1709037098542Python.png",
  },
  {
    course: "Digital Marketing Professional",
    link: "/digital-marketing-professional",
    branch: "Gurugram",
    startDate: "06-09-2025",
    image:
      "https://admin.ducatindia.com/course/1709727356626Digital%20Marketing.jpg",
  },
  {
    course: "DEVOPS",
    link: "/devopstraining",
    branch: "Noida Sector 16",
    startDate: "06-09-2025",
    image: "https://admin.ducatindia.com/course/1709096081808DevOps1.png",
  },
  {
    course: "JAVA FULL STACK DEVELOPER",
    link: "/javafullstackdeveloper",
    branch: "Sector 63, Noida",
    startDate: "06-09-2025",
    image: "https://admin.ducatindia.com/course/1709033964060Java.png",
  },
  {
    course: "MERN STACK",
    link: "/merntraining",
    branch: "Pitampura",
    startDate: "06-09-2025",
    image: "https://admin.ducatindia.com/course/1709034631076MERN%20STACK.png",
  },
  {
    course: "Best Web Designing Training In Gurgaon",
    link: "/web-designing-training-course-in-gurgaon",
    branch: "Gurugram",
    startDate: "06-09-2025",
    image:
      "https://admin.ducatindia.com/course/1709036516633WEB%20DESIGNING1.png",
  },
  {
    course: "DIGITAL MARKETING",
    link: "/digital-marketing",
    branch: "Vikaspuri",
    startDate: "06-09-2025",
    image:
      "https://admin.ducatindia.com/course/1707549077103Digital%20Marketing.png",
  },
  {
    course: "CORE PYTHON",
    link: "/corepythontraining",
    branch: "Vikaspuri",
    startDate: "06-09-2025",
    image: "https://admin.ducatindia.com/course/1709096193450Python.png",
  },
  {
    course: "AWS Associate",
    link: "/aws-associate",
    branch: "Vikaspuri",
    startDate: "06-09-2025",
    image: "https://admin.ducatindia.com/course/1709095824576AWS.png",
  },
  {
    course: "MEAN STACK",
    link: "/mean-stack",
    branch: "",
    startDate: "06-09-2025",
    image: "https://admin.ducatindia.com/course/1709034580514MEAN%20STACK.png",
  },
];

export default function UpcomingCourses() {
  const [index, setIndex] = useState(0);

  // Auto slide every 4s
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % upcomingBatches.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full overflow-hidden bg-gray-50 py-6">
      <div className="container mx-auto">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-800">Upcoming Batches</h2>
        </div>

        <div className="relative w-full">
          {/* Slider track */}
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${index * 300}px)`,
            }}
          >
            {[...upcomingBatches, ...upcomingBatches].map((course, i) => (
              <div key={i} className="min-w-[300px] p-4 flex-shrink-0">
                <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
                  <img
                    src={course.image}
                    alt={course.course}
                    className="w-full h-40 object-contain p-4"
                  />
                  <div className="p-4 flex-grow flex flex-col">
                    <h3 className="text-xl font-semibold mb-2">
                      <a
                        href={course.link}
                        className="text-blue-600 hover:underline"
                      >
                        {course.course}
                      </a>
                    </h3>
                    <p className="text-sm text-gray-600 mb-1">
                      <span className="font-semibold">Branch:</span>{" "}
                      {course.branch || "Not specified"}
                    </p>
                    <p className="text-sm text-gray-600 mb-4">
                      <span className="font-semibold">Starting Date:</span>{" "}
                      {course.startDate}
                    </p>
                    <div className="mt-auto">
                      <button className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-600 transition-colors">
                        <i className="fa fa-phone mr-2" />
                        Request a call back
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <button
            onClick={() =>
              setIndex(
                (prev) =>
                  (prev - 1 + upcomingBatches.length) % upcomingBatches.length
              )
            }
            className="absolute top-1/2 left-2 -translate-y-1/2 bg-white shadow-md px-2 py-1 rounded-full"
          >
            ‹
          </button>
          <button
            onClick={() =>
              setIndex((prev) => (prev + 1) % upcomingBatches.length)
            }
            className="absolute top-1/2 right-2 -translate-y-1/2 bg-white shadow-md px-2 py-1 rounded-full"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
