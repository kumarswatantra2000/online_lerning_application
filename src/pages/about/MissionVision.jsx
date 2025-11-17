import React from "react";

const MissionVision = () => {
  return (
    <section className="bg-white text-gray-800 py-12 px-6 md:px-20">
      {/* OUR MISSION */}
      <div className="mb-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          OUR MISSION
        </h2>
        <div className="w-20 h-1 bg-orange-500 mx-auto mt-2 mb-6"></div>
        <p className="text-justify leading-relaxed text-gray-700 max-w-4xl mx-auto">
          Back in 2000, keeping in mind to train and educate youngsters, we started our journey.
          When we started DUCAT The IT Training School, our passion was and is to train youngsters
          in job-oriented subdomains in the IT industry to secure a career by offering you the best
          IT Training. We are here to guide you to reach the pinnacle of your career. We are aware
          of the fact that getting a job is the prime motive of students after course completion.
          Here at DUCAT, we provide 100% Job assistance. Our IT Institute has 10 branches at Delhi NCR,
          with more than 180 courses and skill sets. Our Institute is helping youngsters to be trained
          in job-oriented courses and improve their career.
        </p>
      </div>

      {/* OUR VISION */}
      <div className="mb-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          OUR VISION
        </h2>
        <div className="w-20 h-1 bg-orange-500 mx-auto mt-2 mb-6"></div>
        <p className="text-justify leading-relaxed text-gray-700 max-w-4xl mx-auto">
          We wish to establish ourselves as an education provider that focuses on giving learners
          job-oriented skills. We believe that the satisfaction you get from your dream job and the
          monthly paycheck will make you and your family feel proud.
        </p>
      </div>

      {/* WHAT DUCAT DO */}
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          WHAT DUCAT DO
        </h2>
        <div className="w-20 h-1 bg-orange-500 mx-auto mt-2 mb-6"></div>
        <ul className="list-disc text-left text-gray-700 max-w-4xl mx-auto space-y-3 pl-6">
          <li>
            DUCAT is a Registered IT Training Institute. We train students from both local and PAN
            India in a variety of nationally recognised professional IT courses.
          </li>
          <li>
            With our streamlined and adaptable course delivery model, we ensure that you thoroughly
            grasp the information and develop useful skills in your selected field.
          </li>
        </ul>
      </div>
    </section>
  );
};

export default MissionVision;
