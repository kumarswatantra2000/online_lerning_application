import React from 'react';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

const Guidance = () => {
  return (
    <div className="bg-blue-700 text-white py-10 px-4 flex flex-col items-center">
      <h2 className="text-2xl font-bold mb-2 text-center">
        Get expert guidance—call or WhatsApp us today!!
      </h2>

      <p className="text-sm text-center mb-6 max-w-xl">
        A roadmap for readying key roles in your organization for business in the digital age.
      </p>

      {/* Call and WhatsApp Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <a
          href="tel:+917070905090"
          className="flex items-center gap-2 bg-white text-blue-700 font-semibold py-2 px-4 rounded shadow hover:bg-gray-100 transition"
        >
          <FaPhoneAlt className="text-green-600" />
          +91-7070905090
        </a>

        <a
          href="https://wa.me/918742993469"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-white text-blue-700 font-semibold py-2 px-4 rounded shadow hover:bg-gray-100 transition"
        >
          <FaWhatsapp className="text-green-600" />
          +91-8742993469
        </a>
      </div>

      {/* Optional image/illustration area */}
      <div className="mt-10">
        <img
          src="/images/guidance-illustration.svg" // Replace this with your actual image path
          alt="Guidance Illustration"
          className="w-64 mx-auto"
        />
      </div>
    </div>
  );
};

export default Guidance;
