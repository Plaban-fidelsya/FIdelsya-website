import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer"; // Footer component

import Homepage from "./components/pages/homepage";
// import AboutPage from "./components/pages/aboutpage";
import ServicePage from "./components/pages/servicepage";
// import Portfolio from "./components/pages/portfolio";
 import CareerPage from "./components/pages/careerpage";
import ContactUs from "./components/pages/contact-us";
import CompanyProfile from "./components/aboutsections/companyprofile";
import LeadershipPage from "./components/aboutsections/leadership";
import IndustriesToServe from "./components/aboutsections/industries-to-serve.tsx";
import Mission from "./components/aboutsections/mission.tsx";
import ServiceModel from "./components/aboutsections/servicemodel.tsx";
import TeamPage from "./components/aboutsections/teampage.tsx";
import Client from "./components/pages/clientpage.tsx";
import CaseStudies from "./components/portfoliosections/casestudies.tsx";
import ProjectPage from "./components/portfoliosections/project.tsx";
import ClientInquiryForm from "./components/layout/from.tsx";


import { Toaster } from "./components/ui/Toaster";

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="min-h-screen flex flex-col bg-white overflow-hidden">
        
        {/* Navbar */}
        <Navbar />

        {/* Main Content */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Homepage />} />
            {/* <Route path="/about" element={<AboutPage />} /> */}
            <Route path="/services" element={<ServicePage />} />
            <Route path="/company-profile" element={<CompanyProfile />} />
            <Route path="/leadership" element={<LeadershipPage/>} />
            {/* <Route path="/portfolio" element={<Portfolio />} /> */}
            <Route path="/careers" element={<CareerPage />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/industries-to-serve" element={<IndustriesToServe />} />
            <Route path="/mission" element={<Mission />} />
            <Route path="/service-model" element={<ServiceModel />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/clients" element={<Client />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/projects" element={<ProjectPage />} />
              <Route path="/client-inquiry" element={<ClientInquiryForm />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />

        {/* Toast */}
        <Toaster />
      </div>
    </Router>
  );
}

export default App;