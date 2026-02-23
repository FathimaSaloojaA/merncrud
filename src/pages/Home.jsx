import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Edit,
  Trash2,
  LogOut,
  AlertTriangle,
} from "lucide-react";
import toast from "react-hot-toast";

function Home() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await API.get("/users/me");
        setUser(res.data);
      } catch (err) {
        toast.error("Session expired. Please login again.");
        localStorage.removeItem("token");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  const handleDelete = async () => {
    try {
      await API.delete("/users/delete");
      toast.success("Account deleted successfully");
      localStorage.removeItem("token");
      navigate("/");
    } catch (err) {
      toast.error("Failed to delete account");
    }
  };

  const confirmLogout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully");
    setShowLogoutConfirm(false);
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-100 via-teal-100 to-cyan-100">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-emerald-500"></div>
      </div>
    );
  }
const BASE_URL =
  import.meta.env.MODE === "development"
    ? "http://localhost:5000"
    : "https://merncrudbackend-cec7.onrender.com";
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-100 via-teal-100 to-cyan-100 p-6">
      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md backdrop-blur-xl bg-white/40 border border-white/30 shadow-2xl rounded-3xl p-8 text-center relative"
      >
        {/* Profile Image */}
        {user?.profileImage && (
          <motion.img
            whileHover={{ scale: 1.05 }}
            src={`${BASE_URL}/uploads/${user.profileImage}`}
            alt="profile"
            className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-emerald-300 shadow-lg"
          />
        )}

        {/* Name & Email */}
        <h2 className="text-2xl font-bold text-gray-800">
          {user?.name}
        </h2>
        <p className="text-gray-600 mb-6">{user?.email}</p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 flex-wrap">
          
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/edit")}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md hover:shadow-xl transition"
          >
            <Edit size={18} />
            Edit
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowDeleteConfirm(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500 text-white shadow-md hover:shadow-xl transition"
          >
            <Trash2 size={18} />
            Delete
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowLogoutConfirm(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-500 text-white shadow-md hover:shadow-xl transition"
          >
            <LogOut size={18} />
            Logout
          </motion.button>
        </div>
      </motion.div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <ConfirmationModal
            title="Confirm Deletion"
            message="This action cannot be undone."
            confirmText="Delete"
            confirmColor="bg-red-500 hover:bg-red-600"
            iconColor="text-red-500"
            onCancel={() => setShowDeleteConfirm(false)}
            onConfirm={handleDelete}
          />
        )}
      </AnimatePresence>

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <ConfirmationModal
            title="Confirm Logout"
            message="Are you sure you want to logout?"
            confirmText="Logout"
            confirmColor="bg-gradient-to-r from-emerald-500 to-teal-500"
            iconColor="text-emerald-500"
            onCancel={() => setShowLogoutConfirm(false)}
            onConfirm={confirmLogout}
          />
        )}
      </AnimatePresence>

    </div>
  );
}

/* Reusable Confirmation Modal */
function ConfirmationModal({
  title,
  message,
  confirmText,
  confirmColor,
  iconColor,
  onCancel,
  onConfirm,
}) {
  return (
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
        <AlertTriangle size={40} className={`${iconColor} mx-auto mb-3`} />
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{message}</p>

        <div className="flex justify-center gap-4">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className={`px-4 py-2 rounded-lg text-white ${confirmColor} transition`}
          >
            {confirmText}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Home;