import { createBrowserRouter } from "react-router";
import Layout from "./Layout";
import Landing from "./pages/Landing";
import NotFound from "./components/NotFound";
import OnlineRegistration from "./pages/OnlineRegistration";
import Placement from "./pages/Placement";
import AboutUS from "./pages/AboutUS";
import CarrerGuidence from "./pages/CarrerGuidence";
import ContactUs from "./pages/ContactUs";
import Corporate from "./pages/Corportaes/Corporate";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "",
        element: <Landing />,
      },
      {
        path: "placement",
        element: <Placement />,
      },
      {
        path: "OnlineRegistration",
        element: <OnlineRegistration />,
      },
      {
        path: "aboutUs",
        element: <AboutUS />,
      },
      {
        path: "corporate",
        element: <Corporate />,
      },
      {
        path: "carrerGuidence",
        element: <CarrerGuidence />,
      },
      {
        path: "contactUs",
        element: <ContactUs />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

export default router;
