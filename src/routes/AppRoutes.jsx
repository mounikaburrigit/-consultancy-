import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import About from "../pages/About/About";

import USA from "../pages/Countries/USA";
import Canada from "../pages/Countries/Canada";
import UK from "../pages/Countries/UK";
import Australia from "../pages/Countries/Australia";

import USAUniversities from "../pages/Universities/USAUniversities";
import CanadaUniversities from "../pages/Universities/CanadaUniversities";
import UKUniversities from "../pages/Universities/UKUniversities";

import Blog from "../pages/Updates/Blog";
import Events from "../pages/Updates/Events";
import Careers from "../pages/Updates/Careers";

import Contact from "../pages/Contact/Contact";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/usa" element={<USA />} />
        <Route path="/canada" element={<Canada />} />
        <Route path="/uk" element={<UK />} />
        <Route path="/australia" element={<Australia />} />
        <Route path="/usa-universities" element={<USAUniversities />} />
        <Route path="/canada-universities" element={<CanadaUniversities />} />
        <Route path="/uk-universities" element={<UKUniversities />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/events" element={<Events />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
