import React from "react";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  const glowAnimation = {
    hover: {
      boxShadow: "0 0 15px #F5AA21, 0 0 30px #F5AA21",
      scale: 1.05,
      transition: { yoyo: Infinity, duration: 1 },
    },
  };

  return (
    <footer className="bg-black text-white pt-12">
      {/* Call to Action */}
      <div className="border border-[#F5AA21] max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-6 py-10 space-y-6 md:space-y-0">
        <h2 className="text-3xl md:text-4xl font-semibold text-center md:text-left text-[#F5AA21]">
          Contact us now to get a quote
        </h2>
        <a href="tel:1234567890">
          <motion.button
            className="bg-[#F5AA21] cursor-pointer text-black font-bold py-3 px-6 rounded transition"
            whileHover={{ boxShadow: "0 0 15px #F5AA21, 0 0 30px #F5AA21", scale: 1.05 }}
          >
            GIVE ME FREE QUOTE
          </motion.button>
        </a>
      </div>

      {/* Footer Links */}
      <div className="max-w-7xl mx-auto py-12 px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Contact Us */}
        <div>
          <h3 className="text-lg font-semibold mb-4 border-b border-[#F5AA21] inline-block text-[#F5AA21]">
            Contact Us
          </h3>
          <ul className="space-y-4 text-sm text-gray-300">
            <li className="flex items-center gap-3">
              <FaPhoneAlt className="text-[#F5AA21]" /> 1-800-700-600
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-[#F5AA21]" /> info@bold-themes.com
            </li>
            <li className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-[#F5AA21]" /> 60 East 65th Street, New York City, NY 10065
            </li>
          </ul>
          <div className="flex gap-4 mt-6 text-white text-lg">
            {[
              { icon: <FaFacebookF />, href: "/" },
              { icon: <FaTwitter />, href: "/" },
              { icon: <FaYoutube />, href: "/" },
            ].map((item, idx) => (
              <motion.a
                key={idx}
                href={item.href}
                whileHover={{ boxShadow: "0 0 10px #F5AA21", scale: 1.1 }}
                className="p-2 rounded-full"
              >
                {item.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Popular Services */}
        <div>
          <h3 className="text-lg font-semibold mb-4 border-b border-[#F5AA21] inline-block text-[#F5AA21]">
            Popular Services
          </h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li>Furnace Inspection</li>
            <li>Dry Sanitation</li>
            <li>Water Filter</li>
            <li>Basic Sanitation</li>
          </ul>
        </div>

        {/* Emergency Tips */}
        <div>
          <h3 className="text-lg font-semibold mb-4 border-b border-[#F5AA21] inline-block text-[#F5AA21]">
            Emergency Tips
          </h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li>Pipe Leaking</li>
            <li>Bathroom Drain Cleaning</li>
            <li>Garden Irrigation</li>
            <li>Law Drainage</li>
          </ul>
        </div>

        {/* Emergency Service */}
        <div>
          <h3 className="text-lg font-semibold mb-4 border-b border-[#F5AA21] inline-block text-[#F5AA21]">
            Emergency Service
          </h3>
          <p className="flex items-center gap-3 text-[#F5AA21] text-xl font-bold mt-4">
            <FaPhoneAlt className="text-[#F5AA21]" />
            1-800-500-333
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
