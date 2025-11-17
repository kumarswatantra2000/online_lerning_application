import React from "react";
import bgImage from "../assets/ducat_image.webp"; // replace with your actual image path
import MissionVision from "./about/MissionVision";
import CorporateCompany from "./Corportaes/CorporateCompany";
import Guidance from "./Corportaes/Guidence";
import TopCourses from "./Home/TopCourses";

const AboutUs = () => {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center flex items-center justify-center h-64 md:h-80"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        {/* Text content */}
        <div className="relative text-center text-white px-4">
          <h2 className="text-2xl md:text-4xl font-bold text-orange-500">
            ABOUT US
          </h2>
          <p className="mt-2 text-lg md:text-xl font-semibold">
            Our #1 Highest Priority is on Building Your Job Oriented Skills
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <MissionVision />
      <CorporateCompany />
      <Guidance />
      <TopCourses />
      </>
  );
};

export default AboutUs;
