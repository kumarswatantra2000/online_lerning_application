import Crousel from "./Home/Crousel";
import TopPrograms from "./Home/TopPrograms";
import UpcomingCourses from "./Home/UpcomingCourses";
import EnrollSection from "./Home/EnrollSection";
import TopCourses from "./Home/TopCourses";

import TestimonialCarousel from "./Home/TestimonialCarousel";

import CourseCarousel from "./Home/CourseCarousel";
import PlacementPartners from "./Home/PlacementParteners";
import RecentBlogsCarousel from "./Home/RecentBlogsCarousel";
import ChatApp from "./Home/ChatApp";

const Landing = () => {
  return (
    <div>
      <Crousel />
      <TopPrograms />
      <UpcomingCourses />
      <EnrollSection />
      <TopCourses />
      <TestimonialCarousel />
      <CourseCarousel />
      <PlacementPartners />
      <RecentBlogsCarousel />
      <ChatApp />
    </div>
  );
};

export default Landing;
