import React from "react";
import logo from "./assets/logo1.jpg"; // make sure you have a logo image

function Navbar() {
  return (
    <nav className="bg-[#1f1f1f] text-white flex justify-between items-center h-20 px-10 shadow-md">
      
      {/* TOP ANIMATED ORANGE LINE */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FF5A09] via-[#F3843E] to-[#FF9900] animate-pulse shadow-[0_0_15px_#FF5A09]"></div>
      <div className="absolute top-20 left-0 w-full h-1 bg-gradient-to-r from-[#FF5A09] via-[#F3843E] to-[#FF9900] animate-pulse shadow-[0_0_15px_#FF5A09]"></div>

      {/* Left: Logo + Name */}
      <div className="flex items-center space-x-3">
        <img
          src={logo}
          alt="GymHub Logo"
          className="h-15 w-15 rounded-full object-cover transition-all duration-300 hover:scale-110 hover:rotate-6 hover:shadow-[0_0_15px_#FF5A09]"
        />
        <h1 className="text-2xl font-bold text-[#FF5A09]">GymHub</h1>
      </div>

      {/* Right: Navigation Links */}
      <div className="flex space-x-8 text-lg font-medium">
        <a href="#" className="hover:text-[#FF5A09] transition-colors duration-300">Home</a>
        <a href="#" className="hover:text-[#FF5A09] transition-colors duration-300">About</a>
        <a href="#" className="hover:text-[#FF5A09] transition-colors duration-300">Classes</a>
        <a href="#" className="hover:text-[#FF5A09] transition-colors duration-300">Trainers</a>
        <a
          href="#"
          className="bg-[#FF5A09] hover:bg-[#F3843E] text-white px-5 py-2 rounded-lg transition-colors duration-300"
        >
          Join Now
        </a>
        
      </div>
    </nav>
  );
}

export default Navbar;
