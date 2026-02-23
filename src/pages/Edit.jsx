import { useState, useEffect } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Mail, ImagePlus } from "lucide-react";
import toast from "react-hot-toast";

function Edit() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    profileImage: null,
  });

  const [existingImage, setExistingImage] = useState("");
  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Fetch current user
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await API.get("/users/me");
        setForm({
          name: res.data.name,
          email: res.data.email,
          profileImage: null,
        });
        setExistingImage(res.data.profileImage);
      } catch (err) {
        toast.error("Session expired. Please login again.");
        localStorage.removeItem("token");
        navigate("/login");
      }
    };

    fetchUser();
  }, [navigate]);

  const BASE_URL =
  import.meta.env.MODE === "development"
    ? "http://localhost:5000"
    : import.meta.env.VITE_API_URL.replace("/api", "");

  // Validation
  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    if (e.target.name === "profileImage") {
      const file = e.target.files[0];
      setForm({ ...form, profileImage: file });

      if (file) {
        setPreview(URL.createObjectURL(file));
      }
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }

    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error("Please fix the errors");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("email", form.email);

      if (form.profileImage) {
        formData.append("profileImage", form.profileImage);
      }

      await API.put("/users/update", formData);

      toast.success("Profile updated successfully!");
      navigate("/home");
    } catch (err) {
      toast.error("Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-100 via-teal-100 to-cyan-100 p-6">
      
      <motion.form
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        onSubmit={handleSubmit}
        className="w-full max-w-md backdrop-blur-xl bg-white/40 border border-white/30 shadow-2xl rounded-3xl p-8 space-y-6 text-center"
      >
        <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
          Edit Profile
        </h2>

        {/* Current / Preview Image */}
        <div className="relative">
          {(preview || existingImage) && (
            <motion.img
              whileHover={{ scale: 1.05 }}
              src={
                preview
                  ? preview
                  :  `${BASE_URL}/uploads/${existingImage}`
              }
              alt="profile"
              className="w-28 h-28 rounded-full mx-auto object-cover border-4 border-emerald-300 shadow-lg"
            />
          )}
        </div>

        {/* Name */}
        <div>
          <div className="relative">
            <User size={18} className="absolute left-3 top-3 text-emerald-500" />
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Full Name"
              className={`w-full pl-10 py-2 rounded-xl bg-white/70 border ${
                errors.name ? "border-red-400" : "border-emerald-200"
              } focus:outline-none focus:ring-2 focus:ring-emerald-400 transition`}
            />
          </div>
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <div className="relative">
            <Mail size={18} className="absolute left-3 top-3 text-emerald-500" />
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              className={`w-full pl-10 py-2 rounded-xl bg-white/70 border ${
                errors.email ? "border-red-400" : "border-emerald-200"
              } focus:outline-none focus:ring-2 focus:ring-emerald-400 transition`}
            />
          </div>
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* Upload New Image */}
        <label className="flex items-center justify-center gap-2 cursor-pointer px-4 py-3 rounded-xl bg-white/70 border border-emerald-200 hover:bg-white transition">
          <ImagePlus size={18} className="text-emerald-500" />
          <span className="text-sm text-gray-700">
            Change Profile Image
          </span>
          <input
            type="file"
            name="profileImage"
            onChange={handleChange}
            className="hidden"
          />
        </label>

        {/* Update Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={loading}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold shadow-lg hover:shadow-2xl transition-all duration-300"
        >
          {loading ? "Updating..." : "Update Profile"}
        </motion.button>

      </motion.form>
    </div>
  );
}

export default Edit;