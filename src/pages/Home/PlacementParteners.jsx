import React from "react";

const PlacementPartners = () => {
  const placementPartners = [
    {
      name: "Ibilt",
      imageUrl: "https://admin.ducatindia.com/clients/1717060440576Ibilt.png",
    },
    {
      name: "Accenture",
      imageUrl:
        "https://admin.ducatindia.com/clients/1717060458759Accenture.png",
    },
    {
      name: "Aditya Birla Group",
      imageUrl:
        "https://admin.ducatindia.com/clients/1717060406072Aditya%20Birla%20Group.png",
    },
    {
      name: "Algoscale",
      imageUrl:
        "https://admin.ducatindia.com/clients/1717060469084Algoscale.png",
    },
    {
      name: "BAJAJ",
      imageUrl: "https://admin.ducatindia.com/clients/1717060480490Bajaj.png",
    },
    {
      name: "Birlasoft",
      imageUrl:
        "https://admin.ducatindia.com/clients/1717060491701Birlasoft.png",
    },
    {
      name: "CSC",
      imageUrl: "https://admin.ducatindia.com/clients/1717060501852CSC.png",
    },
    {
      name: "Cognizant",
      imageUrl:
        "https://admin.ducatindia.com/clients/1717060518401Cognizant%20Logo.png",
    },
    {
      name: "Hewitt",
      imageUrl: "https://admin.ducatindia.com/clients/1717060528527Hewitt.png",
    },
    {
      name: "IBM",
      imageUrl: "https://admin.ducatindia.com/clients/1717060536963IBM.png",
    },
    {
      name: "Steria",
      imageUrl: "https://admin.ducatindia.com/clients/1717060621133Steria.png",
    },
    {
      name: "TATA Consultancy Services",
      imageUrl:
        "https://admin.ducatindia.com/clients/1717060662910TATA%20Consultancy%20Services.png",
    },
    {
      name: "Jubilant",
      imageUrl:
        "https://admin.ducatindia.com/clients/1717060632915Jubilant.png",
    },
    {
      name: "Infosys",
      imageUrl: "https://admin.ducatindia.com/clients/1717060642611Infosys.png",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-center mb-8">
        Our Placement Partners
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {placementPartners.map((partner, index) => (
          <div
            key={index}
            className="group relative flex justify-center items-center h-48 overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <img
              alt={partner.name}
              src={partner.imageUrl}
              className="object-contain w-full h-full p-4 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <p className="text-white text-lg font-semibold text-center px-2">
                {partner.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlacementPartners;
