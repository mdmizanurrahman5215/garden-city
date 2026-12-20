import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";



// import Properties from "../pages/Properties";
// import Projects from "../pages/Projects";
// import About from "../pages/About";
// import Contact from "../pages/Contact";

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* <Route path="/properties" element={<Properties />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} /> */}
    </Routes>
  );
}

export default AppRouter;