
import React, { useState } from "react";
import ChatApp from "./Home/ChatApp";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    center: "",
    course: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted: " + JSON.stringify(formData, null, 2));
  };

  return (
    <div className="flex flex-col md:flex-row border rounded-2xl items-center justify-center gap-10 max-w-6xl mx-auto px-6 py-4">
      
      {/* Left Side - Logo */}
      <div className="flex-1 flex justify-center items-center rounded-lg shadow-md w-full p-6">
        <img
          src="https://static.ambitionbox.com/api/v2/photo/d1VZNzd0MFppVys4czdpL0dYbE96QT09"
          alt="Ducat Logo"
          className=" w-full object-cover rounded-lg"
        />
      </div>

      {/* Right Side - Contact Form */}
      <div className="flex-1 bg-white/65  py-8 px-6 rounded-lg shadow-md w-full">
        <h2 className="text-3xl font-bold text-center text-blue-800 mb-2">
          Contact Us
        </h2>
        <p className="text-center text-gray-600 mb-6">
          For further details, including questions and partnership opportunities,
          please email to:{" "}
          <span className="font-bold text-black">info@ducatindia.com</span> or
          use our contact form.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Name*"
              value={formData.name}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:outline-blue-500"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address*"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:outline-blue-500"
              required
            />
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number*"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:outline-blue-500"
              required
            />
            <select
              name="center"
              value={formData.center}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:outline-blue-500"
              required
            >
              <option value="">Select Branch</option>
              <option value="Noida">Noida</option>
              <option value="Delhi">Delhi</option>
              <option value="Gurgaon">Gurgaon</option>
            </select>
          </div>

          {/* Row 3 */}
          <div>
            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:outline-blue-500"
              required
            >
              <option value="">Select a Course</option>
              <option value="Python">Python</option>
              <option value="Java">Java</option>
              <option value="Full Stack">Full Stack</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <textarea
              name="message"
              placeholder="Message..."
              rows="4"
              value={formData.message}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:outline-blue-500"
            ></textarea>
          </div>

          {/* Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              SEND MESSAGE
            </button>
          </div>
        </form>
        <ChatApp />
      </div>
    </div>
  );
};
export default ContactUs;