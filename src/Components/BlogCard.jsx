// BlogCard.js
import React from 'react';
import { FaFacebookF, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      when: 'beforeChildren',
      staggerChildren: 0.15,
    }
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    }
  },
};

const BlogCard = ({ id, image, category, date, author, comments, title, excerpt }) => {
  return (
    <motion.div 
      className="max-w-full mx-auto bg-black shadow-xl rounded-lg overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Image */}
      <motion.div className="relative h-48 md:h-56 overflow-hidden" variants={itemVariants}>
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </motion.div>

      {/* Content */}
      <div className="p-4 md:p-6">
        {/* Meta Info */}
        <motion.div
          className="text-[#F5AA21] text-xs md:text-sm uppercase tracking-wide flex flex-wrap gap-x-1 gap-y-1"
          variants={itemVariants}
        >
          <span>{category}</span> / 
          <span>{date}</span> / 
          <span>By {author}</span> / 
          <span>{comments} Comments</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="text-xl md:text-2xl font-bold pt-3 md:pt-4 text-[#F5AA21] leading-tight"
          variants={itemVariants}
        >
          {title}
        </motion.h1>

        {/* Excerpt */}
        <motion.p
          className="pt-3 md:pt-4 text-gray-200 leading-relaxed text-sm md:text-base"
          variants={itemVariants}
        >
          {excerpt}
        </motion.p>

        {/* Read More */}
        <motion.div className="pt-4 pb-2" variants={itemVariants}>
          <Link
            to={`/blog/${id}`}
            className="inline-block bg-[#F5AA21] hover:bg-[#d4991b] text-black text-sm px-4 py-2 rounded transition duration-300"
          >
            Read More
          </Link>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          className="flex items-center space-x-3 md:space-x-4 pt-2 pb-4"
          variants={itemVariants}
        >
          <a href="#" className="text-black bg-[#F5AA21] p-1.5 md:p-2 rounded-full hover:bg-black hover:text-[#F4AA21] transition">
            <FaFacebookF className="text-sm md:text-base" />
          </a>
          <a href="#" className="text-black bg-[#F5AA21] p-1.5 md:p-2 rounded-full hover:bg-black hover:text-[#F4AA21] transition">
            <FaTwitter className="text-sm md:text-base" />
          </a>
          <a href="#" className="text-black bg-[#F5AA21] p-1.5 md:p-2 rounded-full hover:bg-black hover:text-[#F4AA21] transition">
            <FaWhatsapp className="text-sm md:text-base" />
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default BlogCard;