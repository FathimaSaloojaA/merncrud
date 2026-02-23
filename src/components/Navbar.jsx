import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Edit,
  LogOut,
  Menu,
  X,
  AlertTriangle,
} from "lucide-react";
import toast from "react-hot-toast";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [location]);

  const confirmLogout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully");
    setShowLogoutConfirm(false);
    setIsOpen(false);
    navigate("/login");
  };

  // Hide on auth pages
  if (location.pathname === "/" || location.pathname === "/login") {
    return null;
  }

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 backdrop-blur-xl bg-white/30 border-b border-emerald-200 shadow-lg"
      >
        {/* Mint Gradient Top Border */}
        <div className="h-1 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400"></div>

        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          
          {/* Logo */}
          <motion.h1
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent cursor-pointer"
            onClick={() => navigate("/home")}
          >
            MintAuth
          </motion.h1>

          {/* Desktop Menu */}
          {isLoggedIn && (
            <div className="hidden md:flex items-center space-x-8 text-slate-700 font-medium">
              <NavItem to="/home" icon={<Home size={18} />} label="Home" />
              <NavItem to="/edit" icon={<Edit size={18} />} label="Edit" />

              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowLogoutConfirm(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md hover:shadow-xl transition-all duration-300"
              >
                <LogOut size={18} />
                Logout
              </motion.button>
            </div>
          )}

          {/* Mobile Menu Button */}
          {isLoggedIn && (
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-emerald-600"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          )}
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-white/70 backdrop-blur-lg border-t border-emerald-200 px-6 py-4 space-y-4"
            >
              <NavItem to="/home" icon={<Home size={18} />} label="Home" />
              <NavItem to="/edit" icon={<Edit size={18} />} label="Edit" />

              <button
                onClick={() => setShowLogoutConfirm(true)}
                className="flex items-center gap-2 w-full px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md"
              >
                <LogOut size={18} />
                Logout
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl p-6 w-80 text-center shadow-2xl"
            >
              <AlertTriangle
                size={40}
                className="text-emerald-500 mx-auto mb-3"
              />
              <h3 className="text-lg font-semibold mb-2">
                Confirm Logout
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Are you sure you want to logout?
              </p>

              <div className="flex justify-center gap-4">
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition"
                >
                  Cancel
                </button>

                <button
                  onClick={confirmLogout}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:shadow-lg transition"
                >
                  Logout
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* Reusable Nav Item */
function NavItem({ to, icon, label }) {
  return (
    <Link
      to={to}
      className="relative flex items-center gap-2 group transition-all duration-300"
    >
      {icon}
      <span>{label}</span>
      <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-emerald-400 to-teal-400 transition-all duration-300 group-hover:w-full"></span>
    </Link>
  );
}

export default Navbar;