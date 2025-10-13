import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaMapMarkerAlt, FaEnvelope, FaPhone, FaCalendarAlt, FaClock, FaWrench, FaCommentAlt, FaCheckCircle, FaArrowRight, FaTimes } from 'react-icons/fa';

const RequestServiceForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    address: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    serviceType: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Get today's date in YYYY-MM-DD format for min attribute
  const today = new Date().toISOString().split('T')[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      localStorage.setItem('serviceRequest', JSON.stringify(formData));
      setIsSubmitting(false);
      setIsSuccess(true);
      setShowSuccessModal(true);
      
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        address: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        serviceType: '',
        message: ''
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
        setShowSuccessModal(false);
      }, 5000);
    }, 1500);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.3 }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8,
      transition: { duration: 0.2 }
    }
  };

  return (
    <div className="min-h-screen rounded-2xl bg-gradient-to-br from-gray-900 to-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.h1 
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Request <span className="text-yellow-400">Service</span>
          </motion.h1>
          <motion.p 
            className="text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Come and visit our quarters or simply send us an email anytime you want. 
            We are open to all suggestions from our audience.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left: Form */}
          <motion.div 
            className="lg:col-span-2 bg-gray-800 rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-700"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-yellow-400 mb-2">First Name</label>
                  <div className="relative">
                    <input
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition"
                      placeholder="John"
                      required
                    />
                    <FaUser className="absolute left-3 top-3.5 text-gray-400" />
                  </div>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-yellow-400 mb-2">Last Name</label>
                  <div className="relative">
                    <input
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition"
                      placeholder="Doe"
                      required
                    />
                    <FaUser className="absolute left-3 top-3.5 text-gray-400" />
                  </div>
                </motion.div>
              </div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-yellow-400 mb-2">Address</label>
                <div className="relative">
                  <input
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition"
                    placeholder="123 Main St, City"
                    required
                  />
                  <FaMapMarkerAlt className="absolute left-3 top-3.5 text-gray-400" />
                </div>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-yellow-400 mb-2">Email</label>
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition"
                      placeholder="john@example.com"
                      required
                    />
                    <FaEnvelope className="absolute left-3 top-3.5 text-gray-400" />
                  </div>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-yellow-400 mb-2">Phone Number</label>
                  <div className="relative">
                    <input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition"
                      placeholder="+1 (555) 123-4567"
                      required
                    />
                    <FaPhone className="absolute left-3 top-3.5 text-gray-400" />
                  </div>
                </motion.div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-yellow-400 mb-2">Preferable Date</label>
                  <div className="relative">
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      min={today}
                      className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition"
                      required
                    />
                    <FaCalendarAlt className="absolute left-3 top-3.5 text-gray-400" />
                  </div>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-yellow-400 mb-2">Preferable Time</label>
                  <div className="relative">
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg py-3 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition appearance-none"
                      required
                    >
                      <option value="">Select time</option>
                      <option>Morning (8 AM - 12 PM)</option>
                      <option>Afternoon (12 PM - 4 PM)</option>
                      <option>Evening (4 PM - 8 PM)</option>
                    </select>
                    <FaClock className="absolute left-3 top-3.5 text-gray-400" />
                    <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                      <svg className="h-4 w-4 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </motion.div>
              </div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-yellow-400 mb-2">Type of Service</label>
                <div className="relative">
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg py-3 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition appearance-none"
                    required
                  >
                    <option value="">Select service</option>
                    <option>HVAC Maintenance</option>
                    <option>Pipe Repair</option>
                    <option>Water Heater Installation</option>
                    <option>Emergency Service</option>
                  </select>
                  <FaWrench className="absolute left-3 top-3.5 text-gray-400" />
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg className="h-4 w-4 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-yellow-400 mb-2">Message</label>
                <div className="relative">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-none transition"
                    placeholder="Tell us more about your request..."
                  ></textarea>
                  <FaCommentAlt className="absolute left-3 top-3.5 text-gray-400" />
                </div>
              </motion.div>

              <motion.button
                type="submit"
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-gray-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>
                    Submit Request <FaArrowRight />
                  </>
                )}
              </motion.button>

              {isSuccess && (
                <motion.div
                  className="flex items-center justify-center gap-2 text-green-400 font-medium p-3 bg-green-900/30 rounded-lg border border-green-800"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <FaCheckCircle className="text-green-400" />
                  Your request has been submitted successfully!
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Right: Contact Info */}
          <motion.div 
            className="bg-gray-800 rounded-2xl shadow-xl p-2 sm:p-8 border border-gray-700"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              Our <span className="text-yellow-400">Support</span>
            </h2>
            
            <p className="text-gray-300 font-medium mb-4">
              Commercial plumbing & boiler services of any kind.
            </p>
            <p className="text-gray-400 mb-8">
              Collection services work best for those who'll be in one location for most of the day.
            </p>
            
            <div className="space-y-6">
              <div className="bg-gray-700/50 p-5 rounded-xl">
                <h3 className="text-lg font-semibold text-yellow-400 mb-3">Contact Information</h3>
                <address className="not-italic text-gray-300 space-y-3">
                  <div className="flex items-start gap-3">
                    <FaMapMarkerAlt className="text-yellow-400 mt-1 flex-shrink-0" />
                    <div>
                      <p>310 West 14th North Street</p>
                      <p>Suite 21, New York, NY 10010</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <FaPhone className="text-yellow-400 flex-shrink-0" />
                    <p>+919876543210</p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <FaEnvelope className="text-yellow-400 flex-shrink-0" />
                    <p>info@bold-themes.com</p>
                  </div>
                </address>
              </div>
              
              <div className="bg-gray-700/50 p-5 rounded-xl">
                <h3 className="text-lg font-semibold text-yellow-400 mb-3">Business Hours</h3>
                <div className="text-gray-300 space-y-2">
                  <div className="flex justify-between">
                    <span>Monday - Friday:</span>
                    <span>8:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday:</span>
                    <span>9:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday:</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-700/50 p-5 rounded-xl">
                <h3 className="text-lg font-semibold text-yellow-400 mb-3">Emergency Support</h3>
                <p className="text-gray-300 mb-3">For emergency services, please call our 24/7 hotline:</p>
                <div className="flex items-center gap-3">
                  <FaPhone className="text-yellow-400 flex-shrink-0" />
                  <p className="text-xl font-bold">+91 98765-43210</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <motion.div 
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <div className="bg-gray-800 rounded-2xl shadow-xl p-8 max-w-md w-full border border-gray-700 relative">
            <button 
              onClick={() => setShowSuccessModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
            >
              <FaTimes />
            </button>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaCheckCircle className="text-green-500 text-3xl" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-3">Request Submitted!</h3>
              <p className="text-gray-300 mb-6">
                Thank you for your service request. We've received your information and will contact you shortly to confirm your appointment.
              </p>
              
              <button 
                onClick={() => setShowSuccessModal(false)}
                className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 px-6 rounded-lg transition-all duration-300"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default RequestServiceForm;