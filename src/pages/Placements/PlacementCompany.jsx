import { useState, useEffect } from "react";

const partners = [
  {
    name: "Cognizant",
    logo: "https://admin.ducatindia.com/clients/1717060518401Cognizant%20Logo.png",
  },
  {
    name: "Hewitt",
    logo: "https://admin.ducatindia.com/clients/1717060528527Hewitt.png",
  },
  {
    name: "IBM",
    logo: "https://admin.ducatindia.com/clients/1717060536963IBM.png",
  },
  {
    name: "Steria",
    logo: "https://admin.ducatindia.com/clients/1717060621133Steria.png",
  },
  {
    name: "TATA Consultancy Services",
    logo: "https://admin.ducatindia.com/clients/1717060662910TATA%20Consultancy%20Services.png",
  },
  {
    name: "Jubilant",
    logo: "https://admin.ducatindia.com/clients/1717060632915Jubilant.png",
  },
  {
    name: "Infosys",
    logo: "https://admin.ducatindia.com/clients/1717060642611Infosys.png",
  },
  {
    name: "Ibilt",
    logo: "https://admin.ducatindia.com/clients/1717060440576Ibilt.png",
  },
  {
    name: "Accenture",
    logo: "https://admin.ducatindia.com/clients/1717060458759Accenture.png",
  },
  {
    name: "Aditya Birla Group",
    logo: "https://admin.ducatindia.com/clients/1717060406072Aditya%20Birla%20Group.png",
  },
  {
    name: "Algoscale",
    logo: "https://admin.ducatindia.com/clients/1717060469084Algoscale.png",
  },
  {
    name: "BAJAJ",
    logo: "https://admin.ducatindia.com/clients/1717060480490Bajaj.png",
  },
  {
    name: "Birlasoft",
    logo: "https://admin.ducatindia.com/clients/1717060491701Birlasoft.png",
  },
  {
    name: "CSC",
    logo: "https://admin.ducatindia.com/clients/1717060501852CSC.png",
  },
];

export default function PlacementCompany() {
  const [index, setIndex] = useState(0);

  // Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % partners.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full overflow-hidden bg-gray-50 py-6">
      <h2 className="text-center text-2xl font-bold mb-6">
        Our Placement Partners
      </h2>

      <div className="relative w-full">
        {/* Slider track */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${index * 200}px)`,
          }}
        >
          {/* Duplicate logos for infinite effect */}
          {[...partners, ...partners].map((partner, i) => (
            <div
              key={i}
              className="min-w-[200px] flex justify-center items-center px-4"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-20 object-contain"
              />
            </div>
          ))}
        </div>

        {/* Controls */}
        <button
          onClick={() =>
            setIndex((prev) => (prev - 1 + partners.length) % partners.length)
          }
          className="absolute top-1/2 left-2 -translate-y-1/2 bg-white shadow-md px-2 py-1 rounded-full"
        >
          ‹
        </button>
        <button
          onClick={() => setIndex((prev) => (prev + 1) % partners.length)}
          className="absolute top-1/2 right-2 -translate-y-1/2 bg-white shadow-md px-2 py-1 rounded-full"
        >
          ›
        </button>
      </div>
    </div>
  );
}
