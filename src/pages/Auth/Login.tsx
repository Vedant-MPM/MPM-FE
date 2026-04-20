import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { loginUser } from "../../services/security/security.service";
export default function Login() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const handleLogin = async () => {
    try {
      const response = await loginUser({
        Email: email,
        Password: password,
        RememberMe: rememberMe,
        user_name: email,
      });

      console.log("Login Response:", response);

      if (response.IsTwoFactorEnabled) {
        console.log("Redirect to OTP screen");
        return;
      }

      if (response.isSuccess) {
        console.log("Login successful");
      }
    } catch (error) {
      console.log(error);
      console.error("Login error:");
    }
  };


  return (
    <div className="h-screen w-full relative flex items-center justify-center bg-[url('/bg.png')] bg-cover bg-center">
    <div className="absolute inset-0 bg-blue-300/60"></div>
      {/* Card */}
      <div className="bg-white shadow-xl rounded-2xl w-[380px] p-8 text-gray-800 z-10">

        {/* Logo + Heading */}
        <div className="text-center mb-6">
          
          {/* Logo */}
          <img
            src="/Logo.png"
            alt="MeasurePM"
            className="w-32 mx-auto mb-4 drop-shadow-md bg-blue-900 p-2 rounded"
            />

          <h1 className="text-2xl font-semibold text-blue-700">
            MeasurePM
          </h1>

          <p className="text-gray-500 text-sm">
            ABA Therapy Management System
          </p>
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="text-sm text-gray-600">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Password */}
        <div className="mb-4 relative">
          <label className="text-sm text-gray-600">Password</label>
          <input
            type={show ? "text" : "password"}
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <span
            className="absolute right-3 top-9 cursor-pointer text-gray-500"
            onClick={() => setShow(!show)}
          >
            {show ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        {/* Options */}
        <div className="flex justify-between items-center mb-5 text-sm">
          <label className="flex items-center gap-2 text-gray-600">
            <input type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            />
            Remember me
          </label>
          <span className="text-blue-600 cursor-pointer hover:underline">
            Forgot Password?
          </span>
        </div>

        {/* Login Button */}
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition" onClick={handleLogin}>
          Sign In
        </button>

        {/* Divider */}
        <div className="flex items-center my-5">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="mx-2 text-gray-400 text-sm">OR</span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        {/* Microsoft Login */}
        <button className="w-full flex items-center justify-center gap-2 border py-2 rounded-lg hover:bg-gray-50 transition">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
            className="w-5"
          />
          <span className="text-gray-700 text-sm">Sign in with Microsoft</span>
        </button>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-6">
          © 2026 MeasurePM. All rights reserved.
        </p>
      </div>
    </div>
  );
}