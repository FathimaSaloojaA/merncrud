import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ImagePlus,
} from "lucide-react";
import toast from "react-hot-toast";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    profileImage: null,
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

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

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!form.profileImage) {
      newErrors.profileImage = "Profile image is required";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    if (e.target.name === "profileImage") {
      setForm({ ...form, profileImage: e.target.files[0] });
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
      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });

      await API.post("/users/signup", formData);

      toast.success("Account created successfully!");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-100 via-teal-100 to-cyan-100 p-4">
      
      <motion.form
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        onSubmit={handleSubmit}
        className="w-full max-w-md backdrop-blur-xl bg-white/40 border border-white/30 shadow-2xl rounded-3xl p-8 space-y-6"
      >
        <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
          Create Account
        </h2>

        {/* Name */}
        <InputField
          icon={<User size={18} />}
          name="name"
          type="text"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />

        {/* Email */}
        <InputField
          icon={<Mail size={18} />}
          name="email"
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />

        {/* Password */}
        <div>
          <div className="relative">
            <Lock
              size={18}
              className="absolute left-3 top-3 text-emerald-500"
            />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className={`w-full pl-10 pr-10 py-2 rounded-xl bg-white/70 border ${
                errors.password
                  ? "border-red-400"
                  : "border-emerald-200"
              } focus:outline-none focus:ring-2 focus:ring-emerald-400 transition`}
            />
            <div
              className="absolute right-3 top-3 cursor-pointer text-emerald-600"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </div>
          </div>
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password}
            </p>
          )}
        </div>

        {/* Profile Image */}
        <div>
          <label className="flex items-center gap-2 cursor-pointer px-4 py-3 rounded-xl bg-white/70 border border-emerald-200 hover:bg-white transition">
            <ImagePlus size={18} className="text-emerald-500" />
            <span className="text-sm text-gray-700">
              {form.profileImage
                ? form.profileImage.name
                : "Upload Profile Image"}
            </span>
            <input
              type="file"
              name="profileImage"
              onChange={handleChange}
              className="hidden"
            />
          </label>
          {errors.profileImage && (
            <p className="text-red-500 text-sm mt-1">
              {errors.profileImage}
            </p>
          )}
        </div>

        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={loading}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold shadow-lg hover:shadow-2xl transition-all duration-300"
        >
          {loading ? "Creating..." : "Sign Up"}
        </motion.button>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-emerald-600 font-semibold cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </motion.form>
    </div>
  );
}

/* Reusable Input Component */
function InputField({
  icon,
  name,
  type,
  placeholder,
  value,
  onChange,
  error,
}) {
  return (
    <div>
      <div className="relative">
        <div className="absolute left-3 top-3 text-emerald-500">
          {icon}
        </div>
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full pl-10 py-2 rounded-xl bg-white/70 border ${
            error ? "border-red-400" : "border-emerald-200"
          } focus:outline-none focus:ring-2 focus:ring-emerald-400 transition`}
        />
      </div>
      {error && (
        <p className="text-red-500 text-sm mt-1">{error}</p>
      )}
    </div>
  );
}

export default Signup;