import React from "react";

const CorporateCompany = () => {
  const logos = [
    { name: "iBilt", src: "https://www.shutterstock.com/image-illustration/ibl-image-based-lighting-acronym-260nw-2610706365.jpg" },
    { name: "Accenture", src: "https://media.gettyimages.com/id/2147877442/photo/the-accenture-plc-logo-is-being-displayed-at-their-pavilion-during-the-mobile-world-congress.jpg?s=612x612&w=gi&k=20&c=XdNEh5GS0uzfEfKs4eVDZJzU3hM1ff7xG5m1DAVo3P8=" },
    { name: "Aditya Birla", src: "https://www.adityabirla.com/_next/image/?url=https%3A%2F%2Fwww.cms.adityabirla.com%2Fuploads%2FUltratech_acaeb26d3d.webp&w=1920&q=100" },
    { name: "Algoscale", src: "https://algoscale.com/wp-content/uploads/2021/02/cropped-logo.png" },
    { name: "Bajaj", src: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Bajaj_Auto_logo.svg" },
    { name: "Birlasoft", src: "https://upload.wikimedia.org/wikipedia/commons/6/6e/Birlasoft_logo.png" },
    { name: "CSC", src: "https://upload.wikimedia.org/wikipedia/commons/b/bb/CSC_Logo.png" },
    { name: "Cognizant", src: "https://upload.wikimedia.org/wikipedia/commons/3/31/Cognizant_logo_2022.svg" },
    { name: "Hewitt", src: "https://www.hcamag.com/au/sponsored-content/hewitt-logo/141018" },
    { name: "IBM", src: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" },
    { name: "Sopra Steria", src: "https://upload.wikimedia.org/wikipedia/commons/f/f5/Sopra_Steria_logo.png" },
    { name: "TCS", src: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Tata_Consultancy_Services_Logo.svg" },
    { name: "Jubilant", src: "https://www.jubilantfoodworks.com/wp-content/uploads/2021/05/logo.png" },
    { name: "Infosys", src: "https://upload.wikimedia.org/wikipedia/commons/6/60/Infosys_logo.svg" },
  ];

  return (
    <div className="bg-gradient-to-r from-indigo-900 to-blue-900 text-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Left Side - Text */}
        <div className="flex-1">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            DUCAT FOR CORPORATES
          </h2>
          <p className="text-yellow-400 font-semibold mb-4">
            Corporate Training Solution that Accelerates Business!
          </p>
          <p className="text-gray-200 leading-relaxed mb-6">
            We believe in interactive learning that is 7 times more effective 
            than passive learning. Today, every company requires digital 
            transformation and they are looking for effective ways to minimize 
            the skills gap. We help corporates with best training programs to 
            align cutting-edge technologies and employees together.
          </p>

          <div className="flex gap-4">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-md shadow-md">
              ASK A DEMO →
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-md shadow-md">
              EXPLORE MORE →
            </button>
          </div>
        </div>

        {/* Right Side - Logos Grid */}
        <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-6">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center bg-white p-4 rounded-md shadow-md hover:scale-105 transition"
            >
              <img
                src={logo.src}
                alt={logo.name}
                className="max-h-14 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CorporateCompany;
