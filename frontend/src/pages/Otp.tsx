import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import loginImg from "../assets/loginimg.png";
import logo from "../assets/GeoBusLogo.jpeg";

const Otp = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Phone passed from login/signup
  const phoneNumber = location.state?.phone || "+91 XXXXX XXXXX";

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const handleChange = (value: string, index: number) => {
    if (!/^[0-9]?$/.test(value)) return;

    let newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next box
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerify = () => {
    const enteredOtp = otp.join("");
    console.log("OTP entered:", enteredOtp);
    navigate("/dashboard"); // replace with real route later
  };

  return (
    <div className="w-full min-h-screen bg-[#d9d9d9] flex flex-col md:flex-row md:items-center md:justify-center">

      {/* MAIN CONTAINER */}
      <div className="flex flex-col md:flex-row w-full md:max-w-5xl md:h-[90vh] rounded-xl overflow-hidden shadow-2xl bg-white">

        {/* LEFT IMAGE */}
        <div className="w-full md:w-[45%]">
          <img
            src={loginImg}
            alt="Bus Illustration"
            className="w-full h-60 md:h-full object-cover"
          />
        </div>

        {/* RIGHT OTP CARD */}
        <div className="w-full md:w-[55%] flex items-center justify-center p-6 md:p-10">
          <div className="w-full max-w-md bg-white p-8 rounded-xl">

            {/* Logo */}
            <div className="flex justify-center mb-4">
              <img src={logo} alt="GeoBus" className="h-10" />
            </div>

            <h2 className="text-2xl font-bold text-center">Verification Code</h2>

            <p className="text-center text-gray-500 text-sm mt-2 mb-6">
              Please enter the 6-digit code sent on <br />
              <span className="font-semibold text-gray-700">
                {phoneNumber} ✎
              </span>
            </p>

            {/* OTP INPUT BOXES */}
            <div className="flex justify-center gap-3 mb-4">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  id={`otp-${i}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(e.target.value, i)}
                  className="w-10 h-12 text-center border rounded-lg text-lg font-semibold outline-green-600"
                />
              ))}
            </div>

            {/* Resend OTP */}
            <p className="text-center text-sm text-green-600 mb-6 cursor-pointer hover:underline">
              Resend OTP
            </p>

            {/* VERIFY BUTTON */}
            <button
              onClick={handleVerify}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition"
            >
              VERIFY
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Otp;
