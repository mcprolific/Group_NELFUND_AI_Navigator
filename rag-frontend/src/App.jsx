import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ChatPage from "./pages/ChatPage";
import EligibilityPage from "./pages/EligibilityPage";
import EligibilityDashboard from "./pages/EligibilityDashboard";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          {/* Home / Landing Page */}
          <Route path="/" element={<Home />} />

          {/* AI Chat Page */}
          <Route path="/chat" element={<ChatPage />} />

          {/* Eligibility Checker Page */}
          <Route path="/eligibility" element={<EligibilityPage />} />
          <Route path="/dashboard" element={<EligibilityDashboard />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
