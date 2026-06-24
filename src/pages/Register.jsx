import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEyeSlash, FaEye,FaWifi, FaSignal, FaArrowLeft } from "react-icons/fa";
import { IoBatteryFull } from "react-icons/io5";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Register() {
    const navigate = useNavigate();
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [dob, setDob] = useState("");
    const [phone, setPhone] = useState("");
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

    const handleRegister = () => {

      if (!firstName) {
        toast.error("First Name is required");
        return;
      }

      if (!lastName) {
        toast.error("Last Name is required");
        return;
      }

      if (!email) {
        toast.error("Email is required");
        return;
      }

      if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email)) {
        toast.error("Enter a valid Gmail address");
        return;
      }
 
      if (!dob) {
        toast.error("Date of Birth is required");
        return;
      }

      if (!phone) {
        toast.error("Phone Number is required");
        return;
      }

      if (!/^\d{10}$/.test(phone)) {
        toast.error("Phone Number must be 10 digits");
        return;
      }

      if (!/^(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&]{8,}$/.test(password)) {
        toast.error(
          "Password must be 8+ characters with 1 number and 1 special character"
        );
        return;
      }

      toast.success("Registration Successful!");
 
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

          {/* Back Arrow */}
          <div className="mb-8">
            <FaArrowLeft 
            onClick={() => navigate("/")}
            className="text-lg text-gray-700 cursor-pointer" />
          </div>

          {/* Heading */}
          <h1 className="text-[30px] font-bold text-gray-800">
            Register
          </h1>

          <p className="text-gray-500 text-[12px] mt-2 mb-6">
            Create an account to continue!
          </p>

          {/* First Name */}
          <input
            type="text"
            placeholder="First Name"
            className="w-full h-11 px-4 rounded-xl border border-gray-200 mb-4 outline-none"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />

          {/* Last Name */}
          <input
            type="text"
            placeholder="Last Name"
            className="w-full h-11 px-4 rounded-xl border border-gray-200 mb-4 outline-none"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            className="w-full h-11 px-4 rounded-xl border border-gray-200 mb-4 outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Date */}
          <input
            type="date"
            className="w-full h-11 px-4 rounded-xl border border-gray-200 mb-4 outline-none"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
          />

          {/* Phone */}
          <div className="flex border border-gray-200 rounded-xl h-11 mb-4">
            <div className="w-20 flex items-center justify-center border-r border-gray-200 text-sm">
              +91 ▼
            </div>

            <input
              type="tel"
              placeholder="Phone Number"
              className="flex-1 px-4 outline-none"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
  
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full h-11 px-4 rounded-xl border border-gray-200 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />


            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <FaEye /> : <FaEyeSlash />}
            </button>
          </div>

          {/* Register Button */}
          <button 
          onClick={handleRegister}
          className="w-full h-11 bg-[#2AA8FF] text-white rounded-2xl mt-6 font-semibold">
            Register
          </button>

          {/* Bottom Text */}
          <p className="text-center mt-20 text-gray-400 text-sm">
            Already have an account?{" "}
            <Link
              to="/"
              className="text-sky-500 font-semibold"
            >
              Log In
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

export default Register;
