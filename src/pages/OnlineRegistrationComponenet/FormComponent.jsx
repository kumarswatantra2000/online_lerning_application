import React, { useState } from "react";

const RegistrationPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    branch: "",
    address: "",
    city: "",
    country: "",
    zipcode: "",
    amount: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    alert("Form Submitted Successfully!");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f')", // Book + Laptop background
      }}
    >
      {/* Glassmorphism Card */}
      <div className="bg-white/30 backdrop-blur-lg shadow-2xl rounded-2xl p-10 w-full max-w-3xl border border-white/20">
        <h2 className="text-3xl font-bold text-white text-center mb-2 drop-shadow-lg">
          📘 Online Registration Form
        </h2>
        <p className="text-white/90 text-center mb-8">
          Register online today and take the first step towards success!
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="text-white block mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter Your Name"
              value={formData.name}
              onChange={handleChange}
              className="p-3 border rounded-xl w-full focus:ring-2 focus:ring-purple-400 outline-none"
              required
            />
          </div>

          {/* Email + Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-white block mb-1">Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter Email Address"
                value={formData.email}
                onChange={handleChange}
                className="p-3 border rounded-xl w-full focus:ring-2 focus:ring-purple-400 outline-none"
                required
              />
            </div>
            <div>
              <label className="text-white block mb-1">Phone Number</label>
              <input
                type="text"
                name="phone"
                placeholder="Enter Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="p-3 border rounded-xl w-full focus:ring-2 focus:ring-purple-400 outline-none"
                required
              />
            </div>
          </div>

          {/* Course + Branch */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-white block mb-1">Course</label>
              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                className="p-3 border rounded-xl w-full focus:ring-2 focus:ring-purple-400 outline-none"
                required
              >
                <option value="">Select Course</option>
                <option value="Python">Python</option>
                <option value="Java">Java</option>
                <option value="React">React</option>
              </select>
            </div>
            <div>
              <label className="text-white block mb-1">Branch</label>
              <select
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                className="p-3 border rounded-xl w-full focus:ring-2 focus:ring-purple-400 outline-none"
                required
              >
                <option value="">Select Branch</option>
                <option value="Noida">Noida</option>
                <option value="Delhi">Delhi</option>
                <option value="Gurgaon">Gurgaon</option>
              </select>
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="text-white block mb-1">Address</label>
            <textarea
              name="address"
              placeholder="Enter Address"
              value={formData.address}
              onChange={handleChange}
              className="p-3 border rounded-xl w-full focus:ring-2 focus:ring-purple-400 outline-none"
              rows="3"
              required
            />
          </div>

          {/* City + Country */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-white block mb-1">City</label>
              <input
                type="text"
                name="city"
                placeholder="Enter City Name"
                value={formData.city}
                onChange={handleChange}
                className="p-3 border rounded-xl w-full focus:ring-2 focus:ring-purple-400 outline-none"
                required
              />
            </div>
            <div>
              <label className="text-white block mb-1">Country</label>
              <input
                type="text"
                name="country"
                placeholder="Enter Country Name"
                value={formData.country}
                onChange={handleChange}
                className="p-3 border rounded-xl w-full focus:ring-2 focus:ring-purple-400 outline-none"
                required
              />
            </div>
          </div>

          {/* Zip + Amount */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-white block mb-1">ZIP Code</label>
              <input
                type="text"
                name="zipcode"
                placeholder="Enter ZIP Code"
                value={formData.zipcode}
                onChange={handleChange}
                className="p-3 border rounded-xl w-full focus:ring-2 focus:ring-purple-400 outline-none"
                required
              />
            </div>
            <div>
              <label className="text-white block mb-1">Amount</label>
              <input
                type="number"
                name="amount"
                placeholder="Enter Amount"
                value={formData.amount}
                onChange={handleChange}
                className="p-3 border rounded-xl w-full focus:ring-2 focus:ring-purple-400 outline-none"
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold p-3 rounded-xl hover:opacity-90 transition duration-300"
          >
            🚀 Submit Registration
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationPage;
