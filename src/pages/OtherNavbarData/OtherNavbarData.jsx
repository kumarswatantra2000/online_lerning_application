import React from "react";
import { NavLink } from "react-router";

const menuItems = [
  // { name: "ContactUs", link: "/contact-us" },
  { name: "AboutUs", link: "/about-us" },
  // { name: "Placements", link: "/placement" },
  { name: "Blog", link: "/blog" },
  { name: "Tutorials", link: "https://tutorials.ducatindia.com/" },
];

const OtherNavbarData = () => {
  return (
    <div>
      <div className="absolute mt-2 z-10 font-normal bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700 dark:divide-gray-600">
        <ul
          className="py-2 text-sm text-gray-700 dark:text-gray-400"
          aria-labelledby="dropdownLargeButton"
        >
          {menuItems.map((items) => (
            <li>
              <NavLink
                to="/AboutUs"
                className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
              >
                {items.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default OtherNavbarData;
