// StudentsList.jsx
import StudentCard from "./StudentCard";
const students = [
  {
    name: "Ashutosh Kumar Jha",
    jobProfile: "Program Analyst",
    package: "8.5 LPA",
    company: "EbixCash",
    image:
      "https://admin.ducatindia.com/placedStudents/1676890153803Ashutosh%20kumar%20jha.PNG",
  },
  {
    name: "Lovekush",
    jobProfile: "Software Developer",
    package: "3.5 LPA",
    company: "MS Technology",
    image:
      "https://admin.ducatindia.com/placedStudents/1715777230733Lovekush.jpeg",
  },
  {
    name: "Sachin Charkhwal",
    jobProfile: "Web Designer",
    package: "2 LPA",
    company: "Paytel Financial Technologies P.Ltd.",
    image:
      "https://admin.ducatindia.com/placedStudents/1715778012007Sachin%20Charkhwal.jpeg",
  },
  {
    name: "Abhishek Chauhan",
    jobProfile: "Manual Testing Engineer",
    package: "4.2 LPA",
    company: "Vivo India P.Ltd.",
    image:
      "https://admin.ducatindia.com/placedStudents/1715778398618Abhishek%20Chauhan.jpeg",
  },
  {
    name: "Kishan Gupta",
    jobProfile: "Software Developer",
    package: "2 LPA",
    company: "Webcity Technologies LLP",
    image:
      "https://admin.ducatindia.com/placedStudents/1715850256497Kishan%20Gupta.jfif",
  },
  {
    name: "Deepak Kumar",
    jobProfile: "Software Developer",
    package: "2 LPA",
    company: "BIZCLOCK INFOTECH",
    image:
      "https://admin.ducatindia.com/placedStudents/1716193439871Deepak%20Kumar.jpeg",
  },
  {
    name: "Rahul Sain",
    jobProfile: "AutoCAD Designer",
    package: "",
    company: "OBJECTIFY TECHNOLOGIES",
    image:
      "https://admin.ducatindia.com/placedStudents/1716193875576Rahul%20Sain.jpeg",
  },
  {
    name: "Bhubnesh Verma",
    jobProfile: "AutoCAD Designer",
    package: "",
    company: "OBJECTIFY TECHNOLOGIES",
    image:
      "https://admin.ducatindia.com/placedStudents/1716194705541Bhubnesh%20Verma.jpeg",
  },
  {
    name: "Somnath Prasad",
    jobProfile: "AutoCAD Designer",
    package: "",
    company: "OBJECTIFY TECHNOLOGIES",
    image:
      "https://admin.ducatindia.com/placedStudents/1716194803361Somnath%20Prasad.jpeg",
  },
  {
    name: "Shabana Khatoon",
    jobProfile: "Junior PHP Developer",
    package: "2 LPA",
    company: "App mingle media",
    image:
      "https://admin.ducatindia.com/placedStudents/1716195756910Shabana%20khatoon.jpg",
  },
  {
    name: "Sujeet Kumar Yadav",
    jobProfile: "AutoCAD Designer",
    package: "",
    company: "OBJECTIFY TECHNOLOGIES",
    image:
      "https://admin.ducatindia.com/placedStudents/1716196123506Sujeet%20Kumar%20Yadav.jpeg",
  },
  {
    name: "Piyush Chawla",
    jobProfile: "Python Developer",
    package: "6 LPA",
    company: "Capgemini",
    image:
      "https://admin.ducatindia.com/placedStudents/1676890312290Piyush%20Chawla.PNG",
  },
  {
    name: "Devesh Tomar",
    jobProfile: "Software Tester",
    package: "5.25 LPA",
    company: "Prover Testing Pvt Ltd.",
    image:
      "https://admin.ducatindia.com/placedStudents/1676890495569Devesh%20Tomar.PNG",
  },
  {
    name: "Sarita Kanhekar",
    jobProfile: "Senior Advisor",
    package: "7.5 LPA",
    company: "Willis Towers Watson",
    image:
      "https://admin.ducatindia.com/placedStudents/1715777493482Sarita%20Kanhekar.jpeg",
  },
  {
    name: "Manshi Kumari",
    jobProfile: "Web Designer",
    package: "2 LPA",
    company: "Paytel Financial Technologies P.Ltd.",
    image:
      "https://admin.ducatindia.com/placedStudents/1715777850334Manshi%20Kumari.jpeg",
  },
  {
    name: "Prabhat Kumar",
    jobProfile: "Web Designer",
    package: "2 LPA",
    company: "Paytel Financial Technologies P.Ltd.",
    image:
      "https://admin.ducatindia.com/placedStudents/1715778065967Prabhat%20Kumar.jpeg",
  },
];

export default function StudentsList() {
  return (
    <section className="py-10 px-6">
      <h2 className="text-2xl font-bold text-center mb-8">
        Best placements offered{" "}
        <p class="top_desc_">
          We provide best career guidance along with appropriate placements.
        </p>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {students.map((student, i) => (
          <StudentCard key={i} student={student} />
        ))}
      </div>
    </section>
  );
}
