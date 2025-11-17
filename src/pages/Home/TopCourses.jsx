export const coursesData = [
  {
    category: "Column 1",
    courses: [
      { name: "Cloud Computing", link: "/cloudcomputingtraining" },
      { name: "Devops", link: "/devopstraining" },
      {
        name: "Cyber Security + AI",
        link: "/cyber-security-training-course-in-noida",
      },
      { name: "Full Stack Development + AI", link: "/javafullstackdeveloper" },
      { name: "Dot Net Core + AI", link: "/dot-net-core" },
    ],
  },
  {
    category: "Column 2",
    courses: [
      { name: "Java + AI", link: "/javafullstackdeveloper" },
      { name: "Mern Stack + AI", link: "/merntraining" },
      { name: "Python", link: "/pythonanddjangotraining" },
      { name: "UI / UX", link: "/ui-ux-design-course" },
      { name: "Business Analytics", link: "/business-analytics" },
    ],
  },
  {
    category: "Column 3",
    courses: [
      { name: "Data Science", link: "/datascienceusingpython" },
      { name: "Data Analytics", link: "/data-analytics-training-in-delhi" },
      { name: "Generative AI", link: "/generative-ai" },
      { name: "Machine Learning", link: "/pythonwithmachinelearning" },
      { name: "AWS", link: "/awstraining" },
    ],
  },
  {
    category: "Column 4",
    courses: [
      { name: "Digital Marketing + AI", link: "/digital-marketing" },
      { name: "Software Testing", link: "/sqttraining" },
      { name: "AutoCAD", link: "/autocadtraining" },
      { name: "ERP", link: "/Best-sap-erp-training" },
      { name: "Azure", link: "/azuretraining" },
    ],
  },
];

export default function TopCourses() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-10">
          <h3 className="text-2xl font-bold text-gray-800">Top Courses</h3>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {coursesData.map((col, index) => (
            <div key={index}>
              <ul className="space-y-2">
                {col.courses.map((course, i) => (
                  <li key={i}>
                    <a
                      href={course.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {course.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
