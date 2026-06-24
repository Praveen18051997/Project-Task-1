import { useState, useEffect } from "react";
import logo from "../assets/logo.webp"
import { Link } from "react-router-dom";
import {FaGoogle, FaFacebookF, FaEye, FaEyeSlash, FaWifi, FaSignal} from "react-icons/fa";
import { IoBatteryFull } from "react-icons/io5";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { 
        hour: "2-digit", 
        minute: "2-digit",
        hour12: true,
      }));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const socialLogin = (platform) => {
    toast.success(`${platform} login successful!`);
  };

  const handleSubmit = () => {
    if (!email) {
      toast.error("Email is required");
      return;
    }

    if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email)) {
      toast.error("Enter a valid Gmail address");
      return;
    }

    if (!password) {
      toast.error("Password is required");
      return;
    }

    if (
      !/^(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&]{8,}$/.test(password)
    ) {
      toast.error(
        "Password must be 8+ characters with 1 number and 1 special character"
      );
      return;
    }

    toast.success("Login Successful!");
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="w-[375px] h-[800px] rounded-[30px] overflow-hidden relative border-3 border-gray-200">

         <div className="absolute top-0 left-0 w-full h-[70px]"
          style={{
            background:
              "linear-gradient(180deg, #1D4ED8 0%, #4EA8FF 35%, #AEE8FF 70%, #FFFFFF 100%)",
            }}
        ></div>

        <div className="relative z-10">
            {/* Status Bar */}
        <div className="h-[44px] flex items-center justify-between px-6">
          <span className="text-[16px] font-semibold">
            {time}
          </span>

          <div className="flex items-center gap-2 text-black">
            <FaSignal className="text-sm" />
            <FaWifi className="text-sm" />
            <IoBatteryFull className="text-lg" />
          </div>
        </div>

        {/* Content */}
        <div className="px-6 pt-3 pb-5 flex flex-col flex-1">

          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img src={logo} alt="Logo" className="w-12 h-12" />
          </div>

          {/* Heading */}
          <h1 className="text-[30px] font-bold text-gray-800 leading-[36px]">
            Sign in to your
            <br />
            Account
          </h1>

          <p className="text-gray-500 text-[12px] mt-3 mb-6">
            Enter your email and password to log in
          </p>

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-11 px-4 rounded-xl border border-gray-200 outline-none mb-2"
          />
            
          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
                onChange={(e) => setPassword(e.target.value)}
              className="w-full h-11 px-4 rounded-xl border border-gray-200 outline-none"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <FaEye /> : <FaEyeSlash />}
            </button>
          </div>

          {/* Remember & Forgot */}
          <div className="flex justify-between items-center mt-4 text-xs">
            <label className="flex items-center gap-2 text-gray-500">
              <input type="checkbox" />
              Remember me
            </label>

            <button className="text-sky-500">
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}
          <button 
          onClick={handleSubmit}
          className="w-full h-11 bg-[#2AA8FF] text-white rounded-2xl mt-6 font-semibold">
            Log In
          </button>

          {/* Divider */}
          <div className="text-center my-5 text-gray-400 text-sm">
            Or
          </div>

          {/* Google */}
          <button 
          onClick={() => socialLogin("Google")}
          className="w-full h-11 border border-gray-200 rounded-xl flex items-center justify-center gap-3">
            <FaGoogle className="text-red-500" />
            Continue with Google
          </button>

          {/* Facebook */}
          <button 
          onClick={() => socialLogin("Facebook")}
          className="w-full h-11 border border-gray-200 rounded-xl flex items-center justify-center gap-3 mt-4">
            <FaFacebookF className="text-blue-600" />
            Continue with Facebook
          </button>

          {/* Bottom Text */}
          <p className="text-center mt-20 text-gray-400 text-sm">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-sky-500 font-semibold"
            >
              Sign Up
            </Link>
          </p>
        </div>
        </div>

        {/* Home Indicator */}
        <div className="flex justify-center items-center h-[34px]">
          <div className="w-[134px] h-[5px] bg-gray-800 rounded-full mt-auto"></div>
        </div>

        <ToastContainer 
        position="top-center" 
        autoClose={2000}
        />

      </div>
    </div>
  );
}

export default Login;