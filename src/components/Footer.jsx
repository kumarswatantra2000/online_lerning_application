import React from "react";

const Footer = () => {
  return (
    <div>
      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Popular Courses */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">
                Our Popular Courses
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <a
                    href="/javafullstackdeveloper"
                    className="block hover:text-white"
                  >
                    Java FullStack
                  </a>
                  <a
                    href="/pythonanddjangotraining"
                    className="block hover:text-white"
                  >
                    Python Full Stack
                  </a>
                  <a href="/.net-fullstack" className="block hover:text-white">
                    .Net Full Stack
                  </a>
                  <a href="/merntraining" className="block hover:text-white">
                    Mern Stack
                  </a>
                  <a href="/meantraining" className="block hover:text-white">
                    Mean Stack
                  </a>
                  <a
                    href="/advancephptraining"
                    className="block hover:text-white"
                  >
                    PHP Full Stack
                  </a>
                </div>
                <div className="space-y-2">
                  <a
                    href="/ui-ux-design-course"
                    className="block hover:text-white"
                  >
                    UI/UX Course
                  </a>
                  <a
                    href="/dataanalyticsusingpython"
                    className="block hover:text-white"
                  >
                    Data Analytics
                  </a>
                  <a
                    href="/cyber-security-training-course-in-noida"
                    className="block hover:text-white"
                  >
                    Cyber Security
                  </a>
                  <a
                    href="/ethicalhackingtraining"
                    className="block hover:text-white"
                  >
                    Ethical Hacking
                  </a>
                  <a href="/awstraining" className="block hover:text-white">
                    AWS Training
                  </a>
                  <a
                    href="/cloudcomputingtraining"
                    className="block hover:text-white"
                  >
                    Cloud Computing
                  </a>
                </div>
              </div>
            </div>
            {/* Other Courses */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">
                Other Top Courses
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <a
                    href="/erp-s4-hana-fico-training"
                    className="block hover:text-white"
                  >
                    SAP Hana Fico
                  </a>
                  <a
                    href="/salesforcedevtraining"
                    className="block hover:text-white"
                  >
                    Salesforce
                  </a>
                  <a href="/ccnatraining" className="block hover:text-white">
                    CCNA
                  </a>
                  <a href="/autocadtraining" className="block hover:text-white">
                    AutoCAD
                  </a>
                  <a
                    href="/graphic-designing-pro-course"
                    className="block hover:text-white"
                  >
                    Graphic Designing
                  </a>
                  <a
                    href="/multimedia-animation"
                    className="block hover:text-white"
                  >
                    Multimedia &amp; Animation
                  </a>
                </div>
                <div className="space-y-2">
                  <a href="/manual_selenium" className="block hover:text-white">
                    Manual + Selenium
                  </a>
                  <a
                    href="/full-stack-qa-training-course-in-noida"
                    className="block hover:text-white"
                  >
                    Full Stack QA
                  </a>
                  <a
                    href="/reactnativetraining"
                    className="block hover:text-white"
                  >
                    React Native
                  </a>
                  <a href="/reactjstraining" className="block hover:text-white">
                    React
                  </a>
                  <a
                    href="/angular2training"
                    className="block hover:text-white"
                  >
                    Angular
                  </a>
                  <a href="/devopstraining" className="block hover:text-white">
                    DevOps
                  </a>
                </div>
              </div>
            </div>
            {/* Policies & Social */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">
                  Policies
                </h4>
                <div className="space-y-2">
                  <a href="/privacy-policy" className="block hover:text-white">
                    Privacy Policy
                  </a>
                  <a href="/refund-policy" className="block hover:text-white">
                    Refund Policy
                  </a>
                  <a href="/tnc" className="block hover:text-white">
                    Terms &amp; Conditions
                  </a>
                  <a href="/blog" className="block hover:text-white">
                    Blog
                  </a>
                  <a
                    href="https://tutorials.ducatindia.com/"
                    target="_blank"
                    className="block hover:text-white"
                  >
                    Tutorials
                  </a>
                </div>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">
                  Follow Us!
                </h4>
                <div className="flex space-x-4 text-xl">
                  <a
                    href="https://www.facebook.com/ducatEducation"
                    target="_blank"
                    className="hover:text-blue-500"
                  >
                    <i className="fa fa-facebook" />
                  </a>
                  <a
                    href="https://instagram.com/ducateducation"
                    target="_blank"
                    className="hover:text-pink-500"
                  >
                    <i className="fa fa-instagram" />
                  </a>
                  <a
                    href="https://youtube.com/@DucatIndiatraining"
                    target="_blank"
                    className="hover:text-red-500"
                  >
                    <i className="fa fa-youtube" />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/ducateducation"
                    target="_blank"
                    className="hover:text-blue-400"
                  >
                    <i className="fa fa-linkedin" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          {/* Footer Tabs (simplified version, Tailwind-ready) */}
          <div className="mt-10">
            <div className="flex flex-wrap gap-2 border-b border-gray-700 pb-2">
              <button className="px-3 py-1 bg-blue-600 text-white rounded">
                Training in Noida
              </button>
              <button className="px-3 py-1 text-gray-300 hover:bg-gray-800 rounded">
                Training in Gurugram
              </button>
              <button className="px-3 py-1 text-gray-300 hover:bg-gray-800 rounded">
                Training in Delhi
              </button>
              <button className="px-3 py-1 text-gray-300 hover:bg-gray-800 rounded">
                Training in Jaipur
              </button>
            </div>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
              <ul className="space-y-1">
                <li>
                  <a href="/digital-marketing" className="hover:text-white">
                    Digital Marketing Training (Noida)
                  </a>
                </li>
                <li>
                  <a href="/javatraining" className="hover:text-white">
                    Java Training (Noida)
                  </a>
                </li>
                <li>
                  <a href="/pythontraining" className="hover:text-white">
                    Python Training (Noida)
                  </a>
                </li>
                <li>
                  <a href="/Best-sap-erp-training" className="hover:text-white">
                    SAP Training (Noida)
                  </a>
                </li>
                <li>
                  <a href="/devopstraining" className="hover:text-white">
                    DevOps Training (Noida)
                  </a>
                </li>
              </ul>
              <ul className="space-y-1">
                <li>
                  <a href="/merntraining" className="hover:text-white">
                    MERN Stack (Noida)
                  </a>
                </li>
                <li>
                  <a href="/mistraining" className="hover:text-white">
                    MIS Training (Noida)
                  </a>
                </li>
                <li>
                  <a href="/dotnetraining" className="hover:text-white">
                    .NET Training (Noida)
                  </a>
                </li>
                <li>
                  <a
                    href="/advancedmicrosoftexceltraining"
                    className="hover:text-white"
                  >
                    Advanced Excel (Noida)
                  </a>
                </li>
                <li>
                  <a
                    href="/powerbitraininginnoida"
                    className="hover:text-white"
                  >
                    Power BI (Noida)
                  </a>
                </li>
              </ul>
              <ul className="space-y-1">
                <li>
                  <a
                    href="/data-science-training-in-noida"
                    className="hover:text-white"
                  >
                    Data Science (Noida)
                  </a>
                </li>
                <li>
                  <a href="/erp-fico" className="hover:text-white">
                    ERP FICO (Noida)
                  </a>
                </li>
                <li>
                  <a href="/erp-hr" className="hover:text-white">
                    ERP HR (Noida)
                  </a>
                </li>
                <li>
                  <a href="/erp-mm" className="hover:text-white">
                    ERP MM (Noida)
                  </a>
                </li>
                <li>
                  <a
                    href="/machinelearningtraining"
                    className="hover:text-white"
                  >
                    Machine Learning (Noida)
                  </a>
                </li>
              </ul>
              <ul className="space-y-1">
                <li>
                  <a
                    href="/microsoft-sql-server-training"
                    className="hover:text-white"
                  >
                    SQL Training (Noida)
                  </a>
                </li>
                <li>
                  <a
                    href="/artificial-intelligence-training-in-noida"
                    className="hover:text-white"
                  >
                    AI Training (Noida)
                  </a>
                </li>
                <li>
                  <a
                    href="/graphicsdesigntraining"
                    className="hover:text-white"
                  >
                    Graphic Designing (Noida)
                  </a>
                </li>
                <li>
                  <a href="/awstraining" className="hover:text-white">
                    AWS Training (Noida)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* Copyright */}
        <div className="bg-gray-800 text-center py-4 text-sm text-gray-400">
          © 2025 S O Infotech Pvt Ltd, All Rights Reserved
        </div>
      </footer>
    </div>
  );
};

export default Footer;
