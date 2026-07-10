import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/sections/Navbar";
import Hero from "./components/layout/Hero";
import About from "./components/sections/About";
import Services from "./components/sections/Services";
import Technologies from "./components/sections/Technologies";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Projects from "./components/sections/Projects";
import CTA from "./components/sections/CTA";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";
import CursorGlow from "./components/CursorGlow";
import AppDevelopment from "./components/Pages/AppDevelopment";
import WebsiteDevelopment from "./components/Pages/WebsiteDevelopment";

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Technologies />
      <WhyChooseUs />
      <Projects />
      <CTA />
      <Contact />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="bg-[#08111F] text-white overflow-x-hidden">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services/app-development" element={<AppDevelopment />} />
          <Route path="/services/website-development" element={<WebsiteDevelopment />} />
        </Routes>

        <Footer />
        <CursorGlow />
      </div>
    </BrowserRouter>
  );
}

export default App;