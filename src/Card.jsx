import React from "react";

function Card({ heading, desc, bgColor, imgSrc, btnText }) {
  return (
    <div
      className={`w-[250px] rounded-2xl overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 border-1 border-[#FF5A09] shadow-[0px_0_10px_#FF5A09]`}
      style={{ backgroundColor: bgColor }}
    >
      <img
        className="w-full h-40 object-cover border-b-2 border-[#FF5A09]"
        src={imgSrc}
        alt={heading}
      />
      <div className="p-5">
        <h1 className="text-2xl font-bold text-white text-center mb-3">
          {heading}
        </h1>
        <p className="text-gray-200 text-center mb-5 text-sm">
          {desc}
        </p>
        <a
          href="#"
          className="block bg-[#e47943] text-white text-center px-4 py-2 rounded-lg font-semibold hover:bg-[#ff7c2b] transition-colors duration-300"
        >
          {btnText}
        </a>
      </div>
    </div>
  );
}

export default Card;
