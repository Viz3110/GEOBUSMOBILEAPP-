import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import loginImg from "../assets/loginimg.png";
import logo from "../assets/GeoBusLogo.jpeg";
import flag from "../assets/image 5.png";
import googleLogo from "../assets/image 4.png";

const Login = () => {
  const [mobile, setMobile] = useState("");
  const navigate = useNavigate();

  const handleRequestOtp = () => {
    if (!mobile.trim()) return;
    navigate("/otp", { state: { phone: `+91 ${mobile}` } });
  };

  return (
    <div className="w-full min-h-screen bg-[#d9d9d9] flex flex-col md:flex-row md:items-center md:justify-center">

      {/* MAIN WRAPPER */}
      <div className="flex flex-col md:flex-row w-full md:max-w-5xl md:h-[90vh] rounded-xl overflow-hidden shadow-2xl bg-white">

        {/* LEFT IMAGE */}
        <div className="w-full md:w-[45%]">
          <img
            src={loginImg}
            alt="Bus Illustration"
            className="w-full h-60 md:h-full object-cover"
          />
        </div>

        {/* RIGHT SIDE - LOGIN CARD */}
        <div className="w-full md:w-[55%] flex items-center justify-center p-6 md:p-10 bg-white">
          <div className="w-full max-w-md">

            {/* LOGO */}
            <div className="flex justify-center mb-4">
              <img src={logo} alt="GeoBus" className="h-10" />
            </div>

            <h2 className="text-2xl font-bold text-center">Welcome Back</h2>
            <p className="text-gray-500 text-center text-sm mb-6">
              Sign in to continue
            </p>

            {/* MOBILE NUMBER INPUT */}
            <div className="border rounded-lg flex items-center px-3 py-2 mb-4 bg-white">
              <img src={flag} alt="India" className="h-5 w-7 mr-2 rounded-sm" />
              <span className="mr-2 font-semibold">+91</span>
              <input
                type="tel"
                placeholder="Enter Mobile Number"
                className="w-full outline-none"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
            </div>

            {/* CAPTCHA BOX — compact & clean */}
            <div
              className="border rounded-md bg-white flex items-center justify-between shadow-sm mb-4 overflow-hidden"
              style={{ height: "40px", paddingInline: "10px" }}
            >
              <div className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4" />
                <span className="text-sm text-gray-600 font-medium">
                  I’m not a robot
                </span>
              </div>

              <img
                src="https://www.gstatic.com/recaptcha/api2/logo_48.png"
                alt="captcha"
                style={{ width: "24px", height: "24px" }}
              />
            </div>

            {/* REQUEST OTP BUTTON */}
            <button
              onClick={handleRequestOtp}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg mb-4 transition"
            >
              REQUEST OTP
            </button>

            {/* DIVIDER */}
            <div className="flex items-center mb-4">
              <div className="flex-grow h-px bg-gray-300"></div>
              <span className="px-2 text-sm text-gray-500">Or continue with</span>
              <div className="flex-grow h-px bg-gray-300"></div>
            </div>

            {/* GOOGLE BUTTON */}
            <button className="w-full border rounded-lg py-2 flex items-center justify-center gap-3 hover:bg-gray-100 transition">
              <img src={googleLogo} alt="Google" className="h-5 w-auto" />
              <span className="font-medium">Sign in with Google</span>
            </button>

            {/* SIGN UP LINK */}
            <p className="text-center text-sm mt-4">
              Don't have an account?{" "}
              <a
                href="/register"
                className="text-green-600 font-medium hover:underline"
              >
                Sign up
              </a>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
