import React from "react";
import { NavLink } from "react-router";

const cousrseList = [
  {
    category: "Diploma Courses + Integrated AI",
    courses: [
      {
        name: "DIPLOMA IN CLOUD COMPUTING & CYBER SECURITY",
        link: "/diploma-in-cloud-computing-&-cyber-security",
      },
      {
        name: "DIPLOMA IN COMPUTER NETWORKING, CLOUD COMPUTING & AI",
        link: "/diploma-in-computer-networking-cloud-computing-ai",
      },
      {
        name: "DIPLOMA IN FULL STACK WEB DEVELOPMENT",
        link: "/full-stack-web-development-diploma",
      },
      {
        name: "DIPLOMA IN DATA SCIENCE + AI",
        link: "/diploma-in-data-science",
      },
      {
        name: "DIPLOMA IN MOTION GRAPHICS & ANIMATION",
        link: "/diploma-in-motion-graphic-and-animation",
      },
    ],
  },
  {
    category: "School of AI",
    courses: [
      {
        name: "MEAN STACK + GEN AI",
        link: "/mean-stack-angular-online-training",
      },
      {
        name: "ADVANCED EXCEL + GEN AI",
        link: "/advancedmicrosoftexceltraining",
      },
      { name: "WEB DEVELOPMENT + GEN AI", link: "/web-development-course" },
      { name: "MOTION GRAPHIC PRO + GEN AI", link: "/motion-graphic-pro" },
      { name: "MERN STACK + GEN AI", link: "/merntraining" },
      {
        name: "CYBER SECURITY + GEN AI",
        link: "/cyber-security-training-course-in-noida",
      },
      { name: "DOT NET FULL STACK + GEN AI", link: "/.net-fullstack" },
      {
        name: "JAVA FULL STACK DEVELOPER + GEN AI",
        link: "/javafullstackdeveloper",
      },
      { name: "DIGITAL MARKETING + GEN AI", link: "/digital-marketing" },
    ],
  },
  {
    category: ".NET",
    courses: [
      { name: ".NET 4 MONTHS", link: "/dot-net-4-months" },
      { name: ".NET CORE", link: "/dot-net-core" },
    ],
  },
  {
    category: "Python",
    courses: [
      {
        name: "PYTHON FULL STACK DEVELOPER COURSE",
        link: "/pythonanddjangotraining",
      },
      { name: "AI USING PYTHON", link: "/aiusingpython" },
      {
        name: "DATA ANALYTICS FOR PROFESSIONAL",
        link: "/data-analytics-for-professional",
      },
      {
        name: "DATA SCIENCE PROFESSIONAL TRAINING",
        link: "/data-science-professional-training",
      },
      {
        name: "DATA ANALYTICS USING PYTHON",
        link: "/dataanalyticsusingpython",
      },
    ],
  },
  {
    category: "Java",
    courses: [
      { name: "JAVA EXPERT", link: "/best-java-training-in-noida" },
      { name: "JAVA FULL STACK WITH DSA", link: "/java-full-stack-with-dsa" },
      {
        name: "SPRING BOOT & MICROSERVICES SECURITY WITH HIBERNATE & JPA",
        link: "/springboottraining",
      },
      {
        name: "DATA STRUCTURE & ALGORITHMS USING JAVA",
        link: "/data-structure-and-algorithms-using-java",
      },
    ],
  },
  {
    category: "Software Testing",
    courses: [
      { name: "MANUAL TESTING", link: "/manual-testing" },
      { name: "MANUAL + SELENIUM", link: "/manual_selenium" },
      { name: "JAVA WITH SELENIUM", link: "/javaseleniumtraining" },
      { name: "PYTHON WITH SELENIUM", link: "/seleniumwithpythontraining" },
      {
        name: "FULL STACK QA",
        link: "/full-stack-qa-training-course-in-noida",
      },
    ],
  },
  {
    category: "Web Designing - Full Stack Development",
    courses: [
      { name: "MERN STACK", link: "/mern-stack" },
      { name: "UI & UX", link: "/ui-ux-design-course" },
      { name: "ANGULAR JS COURSE", link: "/angular2training" },
      { name: "REACT JS", link: "/reactjstraining" },
      { name: "PHP EXPERTS", link: "/phptraining" },
      { name: "WEB DESIGNING", link: "/webdesigntraining" },
      { name: "PHP FULL STACK", link: "/advancephptraining" },
    ],
  },
  {
    category: "Programming Languages",
    courses: [
      { name: "C WITH DATA STRUCTURE & ALGORITHMS", link: "/c-training" },
      {
        name: "OBJECT ORIENTED DATA STRUCTURE & ALGORITHMS",
        link: "/cpptraining",
      },
      { name: "DATA STRUCTURE", link: "/data-structure-training" },
    ],
  },
  {
    category: "Cloud Computing",
    courses: [
      { name: "DEVOPS", link: "/devopstraining" },
      { name: "AWS TRAINING", link: "/awstraining" },
      { name: "CLOUD COMPUTING", link: "/cloudcomputingtraining" },
      { name: "DEVOPS MASTER COURSE", link: "/devops-master-course" },
      { name: "AZ 900 FUNDAMENTAL", link: "/azure-fundamental-training" },
      {
        name: "MICROSOFT AZURE 203 (DATA FACTORY)",
        link: "/microsoft-azure-203-data-factory",
      },
      {
        name: "AZ 104 AZURE ADMINISTRATOR",
        link: "/azure-admin-training-in-noida",
      },
    ],
  },
  {
    category: "Salesforce",
    courses: [
      { name: "SALESFORCE DEVELOPMENT", link: "/salesforcedevtraining" },
      { name: "SALESFORCE ADMIN", link: "/salesforce-admin" },
    ],
  },
  {
    category: "CAD Training",
    courses: [
      { name: "REVIT ARCHITECTURE", link: "/revit-architecture" },
      {
        name: "DIPLOMA IN INTERIOR DESIGN AT DUCAT INDIA",
        link: "/diploma-in-interior-design",
      },
      { name: "CATIA", link: "/catiatraining" },
      { name: "PRO-E", link: "/proetraining" },
      { name: "VRAY", link: "/vray-training" },
      { name: "MEP", link: "/mep-training" },
      { name: "STAAD PRO", link: "/staadprotraining" },
      { name: "3D STUDIO MAX", link: "/3dmaxtraining" },
      { name: "UNIGRAPHICS", link: "/unigraphicstraining" },
      { name: "ANSYS", link: "/ansystraining" },
      { name: "SOLIDWORKS", link: "/solidworkstraining" },
      { name: "AUTOCAD", link: "/autocadtraining" },
    ],
  },
  {
    category: "Mobile Application Development",
    courses: [
      { name: "ANDROID", link: "/androidtraining" },
      {
        name: "CORE JAVA WITH ANDROID AND KOTLIN",
        link: "/corejavaandroidandkotlintraining",
      },
      {
        name: "CORE JAVA WITH ANDROID AND FLUTTER",
        link: "/corejavaandroidandfluttertraining",
      },
      { name: "FLUTTER", link: "/fluttertraining" },
    ],
  },
  {
    category: "Network & Security",
    courses: [
      { name: "CCNA", link: "/ccnatraining" },
      { name: "CCNP CORE", link: "/coreccnptraining" },
      { name: "CCNP ADVANCE", link: "/advanceccnptraining" },
      { name: "ETHICAL HACKING WITH AI", link: "/ethicalhackingtraining" },
      {
        name: "DIPLOMA IN COMPUTER NETWORKING & CYBER SECURITY (12 MONTHS)",
        link: "/1-year-diploma-in-computer-networking-&-cyber-security-course",
      },
      { name: "MCSA", link: "/mcsatraining" },
      { name: "LINUX TRAINING", link: "/linux-administration" },
    ],
  },
  {
    category: "Digital Marketing",
    courses: [
      {
        name: "ADVANCE DIGITAL MARKETING",
        link: "/advance-digital-marketing-course",
      },
    ],
  },
  {
    category: "MIS - Advanced Excel - BI Tools",
    courses: [
      { name: "MIS TRAINING COURSE", link: "/mistraining" },
      { name: "POWER BI", link: "/powerbitraininginnoida" },
    ],
  },
  {
    category: "ERP",
    courses: [
      { name: "ERP PP TRAINING IN NOIDA", link: "/erp-pp" },
      { name: "ERP S4 HANA FICO", link: "/erp-s4-hana-fico-training" },
      { name: "ERP S4 HANA MM", link: "/s4-hana-mm-training" },
      { name: "ERP S4 HANA SD", link: "/erp-sd" },
      { name: "ERP S4 HANA ABAP", link: "/erp-abap" },
      {
        name: "ERP S4 HANA ADMINISTRATION TRAINING",
        link: "/erp-sap-hana-training",
      },
      { name: "ERP UI5 FIORI", link: "/erp-sap-fiori-training" },
      { name: "ERP BI & BW", link: "/erpbibwtraining" },
      { name: "ERP SUCCESS FACTORS", link: "/sap-success-factors-training" },
      { name: "ERP S4 HANA BASIS", link: "/erp-basis" },
      { name: "ERP SAP COURSE", link: "/best-sap-erp-training" },
    ],
  },
  {
    category: "Industrial Training",
    courses: [
      {
        name: "6 MONTHS INDUSTRIAL TRAINING",
        link: "/6-months-industrial-training",
      },
    ],
  },
  {
    category: "Others",
    courses: [
      { name: "SQL + PL/SQL", link: "/plsqltraining" },
      { name: "DATA ENGINEER", link: "/data-engineer-hadoop" },
      { name: "BUSINESS ANALYTICS", link: "/business-analytics" },
      { name: "SCRUM MASTER", link: "/scrum-master" },
      { name: "CORE JAVA + HADOOP", link: "/javahadooptraining" },
      { name: "MICROSOFT SQL SERVER", link: "/microsoft-sql-server-training" },
      { name: "HR GENERALIST", link: "/hrgeneralisttraining" },
      { name: "COGNOS 10 BI", link: "/bicognostraining" },
      { name: "SAS", link: "/sastraining" },
      { name: "SAS BI", link: "/sasbitraining" },
      { name: "BLOCKCHAIN", link: "/blockchaintraining" },
      { name: "IOT", link: "/iottraining" },
      { name: "IOT WITH ARDUINO", link: "/iotwitharduinotraining" },
      { name: "RHCVA", link: "/rhcvatraining" },
      { name: "PMP TRAINING", link: "/pmp-training" },
    ],
  },
];

const NavbarCourseList = () => {
  return (
    <div className="absolute mt-2 z-10 font-normal bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-70 dark:bg-gray-700 dark:divide-gray-600">
      {cousrseList.map((single_course) => (
        <ul className="flex">
          {/* Parent Menu Item */}
          <li className="relative group">
            <NavLink
              to="dashboard"
              className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
            >
              {single_course.category}
            </NavLink>

            {/* Hover Component (appears on hover) */}
            <div className="absolute  left-70 top-0  hidden w-64 rounded-lg bg-gray-50 p-10 shadow-lg group-hover:block dark:bg-gray-700">
              {single_course.courses.map((course) => (
                <ul className=" space-y-2 text-sm">
                  <li>
                    <NavLink
                      to="/mern-ai"
                      className="block px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-600"
                    >
                      {course.name}
                    </NavLink>
                  </li>
                </ul>
              ))}
            </div>
          </li>
        </ul>
      ))}
    </div>
  );
};

export default NavbarCourseList;
