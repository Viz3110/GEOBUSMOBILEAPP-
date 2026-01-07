import React from "react";

const StepIndicator = () => {
  return (
    <div className="w-full bg-white rounded-xl shadow p-4 flex items-center justify-around text-sm font-semibold">
      
      <div className="text-green-700">1. Select Seats</div>
      <div className="text-gray-500">2. Boarding Point</div>
      <div className="text-gray-500">3. Passenger Info</div>
    
    </div>
  );
};

export default StepIndicator;
