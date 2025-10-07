import React from "react";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#1E1E1E] text-gray-300 pt-12 pb-6 px-10 md:px-20 border-t border-[#FF5A09]/30">
      <div className="grid md:grid-cols-4 gap-10">

        {/* Logo and About */}
        <div>
          <h2 className="text-2xl font-bold text-[#FF5A09] mb-4">GymHub</h2>
          <p className="text-sm text-gray-400 leading-relaxed">
            Train hard. Stay fit. Transform yourself with GymHub — 
            your ultimate destination for strength, stamina, and self-growth.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-[#FF5A09] transition">Home</a></li>
            <li><a href="#" className="hover:text-[#FF5A09] transition">About Us</a></li>
            <li><a href="#" className="hover:text-[#FF5A09] transition">Trainers</a></li>
            <li><a href="#" className="hover:text-[#FF5A09] transition">Classes</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
          <ul className="space-y-3 text-gray-400">
            <li className="flex items-center gap-2"><MapPin size={18} className="text-[#FF5A09]" /> Lahore, Pakistan</li>
            <li className="flex items-center gap-2"><Phone size={18} className="text-[#FF5A09]" /> +92 300 1234567</li>
            <li className="flex items-center gap-2"><Mail size={18} className="text-[#FF5A09]" /> info@gymhub.com</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex gap-5">
            <a href="#" className="hover:text-[#FF5A09] transition"><Facebook /></a>
            <a href="#" className="hover:text-[#FF5A09] transition"><Instagram /></a>
            <a href="#" className="hover:text-[#FF5A09] transition"><Twitter /></a>
          </div>
        </div>

      </div>

      {/* Bottom line */}
<div className="mt-10 w-screen relative left-1/2 right-1/2 -ml-[50vw] border-t pt-6 text-center text-sm text-gray-500"
  style={{ borderColor: "#FF5A09" }}>
  © {new Date().getFullYear()} <span className="text-[#FF5A09] font-semibold">GymHub</span>. All rights reserved.
</div>


    </footer>
  );
}

export default Footer;
