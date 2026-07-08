import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Properties from "../pages/Properties";
import About from "../pages/About";
import Contact from "../pages/Contact";
import PropertyDetails from "../pages/PropertyDetails";

function AppRoutes() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/properties"
        element={<Properties />}
      />

      <Route
        path="/about"
        element={<About />}
      />

      <Route
        path="/contact"
        element={<Contact />}
      />

      <Route
        path="/property/:id"
        element={<PropertyDetails />}
      />

    </Routes>
  );
}

export default AppRoutes;