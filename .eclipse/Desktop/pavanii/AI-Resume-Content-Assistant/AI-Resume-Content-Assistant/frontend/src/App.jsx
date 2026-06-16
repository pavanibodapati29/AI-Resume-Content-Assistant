import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ResumeBuilder from "./pages/ResumeBuilder";
import PromptOptimizer from "./pages/PromptOptimizer";
import ATSAnalyzer from "./pages/ATSAnalyzer";
import CoverLetter from "./pages/CoverLetter";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resume-builder" element={<ResumeBuilder />} />
        <Route path="/prompt-optimizer" element={<PromptOptimizer />} />
        <Route path="/ats-analyzer" element={<ATSAnalyzer />} />
        <Route path="/cover-letter" element={<CoverLetter />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;