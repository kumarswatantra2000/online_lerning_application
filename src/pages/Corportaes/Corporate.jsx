import React from "react";
import CorporateCompany from "./CorporateCompany";
import TrainingBenefits from "./TraininfBenefits";
import Guidence from "./Guidence";
import ChatApp from "../Home/ChatApp";

const Corporate = () => {
  return (
    <>
    <section className="w-full bg-blue-900 text-white flex flex-col lg:flex-row items-center justify-around p-30">
      {/* Left Side - Text */}
      <div className="lg:w-1/2 mb-8 lg:mb-0 lg:pr-12">
        <h2 className="text-4xl font-bold leading-snug">
          Level Up Your <span className="text-yellow-400">Workforce,</span>
          <br />
          Invest In Skills For a{" "}
          <span className="text-yellow-400">Future-Proof Growth</span>
        </h2>
        <p className="mt-6 text-lg leading-relaxed">
          By investing in your team`s skills today, you`re building a strong
          foundation for future success.
        </p>
      </div>

      {/* Right Side - Form */}
      <div className="lg:w-[600px] bg-white rounded-2xl shadow-xl p-8 text-gray-800 ">
        <h3 className="text-xl font-bold text-center mb-6 relative">
          ENQUIRY NOW
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-orange-500"></span>
        </h3>
        <form className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Name*"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Email*"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Phone*"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Center*"
              defaultValue="Gurugram"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Select a Course*</option>
            <option>Python Fullstack</option>
            <option>React.js</option>
            <option>Django</option>
            <option>Data Science</option>
          </select>

          <input
            type="text"
            placeholder="Company Name*"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            placeholder="Any Query?"
            rows="3"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
    <TrainingBenefits />
    <CorporateCompany />
    <Guidence />
    <ChatApp />

    
    </>
    
  );
};
export default Corporate;
