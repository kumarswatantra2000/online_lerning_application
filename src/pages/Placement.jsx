import React from "react";
import StudentsList from "./Placements/StudentList";
import PlacementCompany from "./Placements/PlacementCompany";
import ChatApp from "./Home/ChatApp";

const Placement = () => {
  return (
    <div>
      <StudentsList />
      <ChatApp />
    </div>
  );
};

export default Placement;
