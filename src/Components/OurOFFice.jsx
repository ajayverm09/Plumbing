import React from "react";
import { motion } from "framer-motion";
import {
  FaClock,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";

const OurOffice = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  const contactItemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.4 },
    },
    hover: {
      x: 5,
      transition: { duration: 0.2 },
    },
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-900 to-black py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Visit Our <span className="text-yellow-400">Office</span>
          </motion.h2>
          <motion.p
            className="text-gray-300 text-sm sm:text-base max-w-xl sm:max-w-2xl mx-auto px-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Our company provides warehousing and distribution from our
            headquarters. Feel free to visit us during business hours or contact
            us anytime.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
          {/* Left: Info Section with Background */}
          <motion.div
            className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px] sm:h-[450px] lg:h-auto"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://prohauz.bold-themes.com/plumbing/wp-content/uploads/sites/8/2018/10/inner_office.jpg')",
              }}
            >
              {/* Overlay with gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/80 to-black/70"></div>
            </div>

            {/* Content */}
            <motion.div
              className="relative z-10 h-full flex flex-col justify-center p-6 sm:p-8 md:p-10"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.h2
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-0 sm:mb-6"
                variants={itemVariants}
              >
                Our <span className="text-yellow-400">Office</span>
              </motion.h2>

              <motion.p
                className="text-gray-200 text-sm sm:text-base mb-3 sm:mb-10 max-w-md"
                variants={itemVariants}
              >
                Our company provides warehousing and distribution from our
                headquarters. Visit us during business hours or contact us
                anytime.
              </motion.p>

              {/* Contact Details */}
              <motion.div
                className="space-y-4 sm:space-y-6"
                variants={containerVariants}
              >
                {/* Working Hours */}
                <motion.div
                  className="flex items-start space-x-3 sm:space-x-4 group cursor-pointer"
                  variants={contactItemVariants}
                  whileHover="hover"
                >
                  <div className="bg-yellow-500/10 p-2 sm:p-3 rounded-full flex-shrink-0">
                    <FaClock className="text-yellow-400 text-lg sm:text-xl" />
                  </div>
                  <div>
                    <p className="font-bold text-yellow-400 mb-1 text-sm sm:text-base">
                      WORKING HOURS
                    </p>
                    <p className="text-gray-200 text-sm">
                      <span className="block">
                        Mon - Sat: 8:00 AM - 6:00 PM
                      </span>
                      <span className="block">Sunday: Closed</span>
                    </p>
                  </div>
                </motion.div>

                {/* Call Center */}
                <motion.div
                  className="flex items-start space-x-3 sm:space-x-4 group cursor-pointer"
                  variants={contactItemVariants}
                  whileHover="hover"
                >
                  <div className="bg-yellow-500/10 p-2 sm:p-3 rounded-full flex-shrink-0">
                    <FaPhoneAlt className="text-yellow-400 text-lg sm:text-xl" />
                  </div>
                  <div>
                    <p className="font-bold text-yellow-400 mb-1 text-sm sm:text-base">
                      CALL CENTER
                    </p>
                    <p className="text-gray-200 text-sm">
                      <span className="block">1-800-700-600</span>
                      <span className="block text-xs sm:text-sm">
                        Available 24/7
                      </span>
                    </p>
                  </div>
                </motion.div>

                {/* Location */}
                <motion.div
                  className="flex items-start space-x-3 sm:space-x-4 group cursor-pointer"
                  variants={contactItemVariants}
                  whileHover="hover"
                >
                  <div className="bg-yellow-500/10 p-2 sm:p-3 rounded-full flex-shrink-0">
                    <FaMapMarkerAlt className="text-yellow-400 text-lg sm:text-xl" />
                  </div>
                  <div>
                    <p className="font-bold text-yellow-400 mb-1 text-sm sm:text-base">
                      LOCATION
                    </p>
                    <p className="text-gray-200 text-sm">
                      <span className="block">1010 Avenue, New York</span>
                      <span className="block">NY 10018 US</span>
                    </p>
                  </div>
                </motion.div>

                {/* Email */}
                <motion.div
                  className="hidden sm:flex items-start space-x-3 sm:space-x-4 group cursor-pointer"
                  variants={contactItemVariants}
                  whileHover="hover"
                >
                  <div className="bg-yellow-500/10 p-2 sm:p-3 rounded-full flex-shrink-0">
                    <FaEnvelope className="text-yellow-400 text-lg sm:text-xl" />
                  </div>
                  <div>
                    <p className="font-bold text-yellow-400 mb-1 text-sm sm:text-base">
                      WRITE US
                    </p>
                    <p>
                      <a
                        href="mailto:info@bold-themes.com"
                        className="text-gray-200 hover:text-yellow-400 transition-colors flex items-center gap-1 text-sm"
                      >
                        info@bold-themes.com
                        <FaArrowRight className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right: Map Section */}
          <motion.div
            className="h-[300px] sm:h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl border-4 border-yellow-400"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            whileHover={{ scale: 1.01 }}
          >
            <iframe
              title="Google Map - Our Office Location"
              className="w-full h-full"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3068.967407185314!2d-104.96309138468654!3d39.752609679446846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x876c78d58bfe559f%3A0x7c5d67cdb169c8ef!2sFive%20Points%2C%20Denver%2C%20CO!5e0!3m2!1sen!2sus!4v1630628620472!5m2!1sen!2sus"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>

        {/* Additional Info Section */}
        <motion.div
          className="mt-8 sm:mt-12 bg-gray-800/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                title: "Free Parking",
                description:
                  "We offer free parking for all our clients and visitors.",
              },
              {
                title: "Wheelchair Accessible",
                description:
                  "Our office is fully accessible for wheelchair users.",
              },
              {
                title: "Reception Area",
                description:
                  "Comfortable waiting area with refreshments available.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="bg-gray-700/50 p-4 sm:p-5 rounded-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
              >
                <h3 className="text-base sm:text-lg font-bold text-yellow-400 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OurOffice;
