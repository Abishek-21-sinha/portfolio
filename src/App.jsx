import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import { AppNavbar } from "./Navbar/appnav";
import { HomePages } from "./HomePage/HomePages";
import { About } from "./HomePage/About";
import { Skills } from "./HomePage/Skills";
import { Education } from "./HomePage/Education";
import { Project } from "./HomePage/Project";
import Footer from "./HomePage/Footer";
import { Contact } from "./HomePage/Contact";
import ScrollToTopButton from "./Navbar/ScrollToTopButton";

function App() {
  return (
    <div > {/* ✅ Global wrapper */}
      <BrowserRouter>
        {/* Navbar hamesha show hoga */}
        <AppNavbar />
        <HomePages />
        <About />
        <Skills />
        <Education />
        <Project />
        <Contact />
        <Footer />
        <ScrollToTopButton />
        <Routes>
          
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
