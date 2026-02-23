import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Toaster } from "react-hot-toast";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Edit from "./pages/Edit";
import Navbar from "./components/Navbar";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="min-h-screen"
      >
        <Routes location={location}>
          <Route path="/" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/edit" element={<Edit />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <BrowserRouter>
      {/* 🌊 Global Mint Gradient Background */}
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-100 relative overflow-hidden">
        
        {/* ✨ Decorative Blur Glow Effects */}
        <div className="absolute top-0 -left-20 w-96 h-96 bg-emerald-300 opacity-30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-teal-300 opacity-30 rounded-full blur-3xl animate-pulse"></div>

        {/* 🧊 Glass Overlay Container */}
        <div className="relative z-10 backdrop-blur-sm">
          <Navbar />
          <AnimatedRoutes />
        </div>

        {/* 🔔 Toast Notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "rgba(255,255,255,0.8)",
              backdropFilter: "blur(10px)",
              color: "#065f46",
              borderRadius: "12px",
              border: "1px solid rgba(16,185,129,0.2)"
            }
          }}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;