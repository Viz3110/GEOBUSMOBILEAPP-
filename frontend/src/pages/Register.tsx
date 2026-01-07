import React from "react";
import loginImg from "../assets/loginimg.png";
import logo from "../assets/GeoBusLogo.jpeg";
import flag from "../assets/image 5.png";
import googleLogo from "../assets/image 4.png";

const Register = () => {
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

        {/* RIGHT FORM */}
        <div className="w-full md:w-[55%] flex items-center justify-center p-6 md:p-10 bg-white">
          <div className="w-full max-w-md">

            {/* Logo */}
            <div className="flex justify-center mb-4">
              <img src={logo} alt="GeoBus" className="h-10" />
            </div>

            <h2 className="text-2xl font-bold text-center">Create Account</h2>
            <p className="text-gray-500 text-center text-sm mb-6">
              Start Your Smart Travel Journey
            </p>

            {/* NAME INPUT ROW */}
            <div className="flex gap-3 mb-4">
              <input
                type="text"
                placeholder="First Name"
                className="w-1/2 border rounded-lg px-3 py-2 outline-none"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="w-1/2 border rounded-lg px-3 py-2 outline-none"
              />
            </div>

            {/* OPTIONAL EMAIL */}
            <input
              type="email"
              placeholder="Email (optional)"
              className="w-full border rounded-lg px-3 py-2 mb-4 outline-none"
            />

            {/* MOBILE NUMBER */}
            <div className="border rounded-lg flex items-center px-3 py-2 mb-6 bg-white">
              <img src={flag} alt="India" className="h-5 w-7 mr-2 rounded-sm" />
              <span className="mr-2 font-semibold">+91</span>
              <input
                type="tel"
                placeholder="Enter Mobile Number"
                className="w-full outline-none"
              />
            </div>

            {/* CREATE ACCOUNT BUTTON */}
            <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg mb-4 transition">
              Create Account
            </button>

            {/* Divider */}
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

            {/* SIGN IN LINK */}
            <p className="text-center text-sm mt-4">
              Have an account?{" "}
              <a href="/login" className="text-green-600 font-medium hover:underline">
                Sign in
              </a>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
