// Blog.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import BlogCard from '../Components/BlogCard';
import { blogData } from '../Components/BlogData';

const Blog = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 6;

  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = blogData.slice(indexOfFirstBlog, indexOfLastBlog);
  const totalPages = Math.ceil(blogData.length / blogsPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    // Scroll to top when changing pages
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.15,
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  // Reset animations when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <div className="overflow-x-hidden">
      {/* Header Section */}
      <section
        className="relative bg-cover bg-center h-[60vh] md:h-[80vh] flex items-center justify-center px-4"
        style={{
          backgroundImage:
            "url('https://prohauz.bold-themes.com/plumbing/wp-content/uploads/sites/8/2018/09/featured_image.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white max-w-5xl mx-auto">
          <motion.div
            className="text-base md:text-lg font-bold uppercase tracking-widest mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Home
          </motion.div>
          <motion.h1
            className="text-3xl md:text-5xl lg:text-6xl font-bold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Blog
          </motion.h1>
          <motion.div
            className="w-[90%] md:w-[30%] h-[2px] absolute top-[15%] left-1/2 -translate-x-1/2 border border-white opacity-20"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
          />
        </div>
      </section>

      {/* Blog Content */}
      <section className="max-w-7xl mx-auto px-4 py-8 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8">
          {/* Blog List */}
          <motion.div
            key={currentPage} // Key to reset animation when page changes
            className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {currentBlogs.length > 0 ? (
              currentBlogs.map((item) => (
                <motion.div key={item.id} variants={itemVariants}>
                  <BlogCard {...item} />
                </motion.div>
              ))
            ) : (
              <p className="col-span-full text-gray-500 text-center py-8">No blogs found.</p>
            )}
          </motion.div>

          {/* Sidebar */}
          <motion.aside
            key={`sidebar-${currentPage}`} // Key to reset animation when page changes
            className="lg:col-span-1 mt-8 lg:mt-0"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <h2 className="text-xl font-bold mb-4 border-b pb-2">Latest Blogs</h2>
            <ul className="space-y-4">
              {blogData.slice(-3).reverse().map((blog) => (
                <motion.li
                  key={blog.id}
                  className="border-b pb-2"
                  variants={itemVariants}
                >
                  <Link
                    to={`/blog/${blog.id}`}
                    className="text-[#F5AA21] hover:underline font-semibold text-sm md:text-base"
                  >
                    {blog.title}
                  </Link>
                  <p className="text-xs md:text-sm text-gray-500">{blog.date}</p>
                </motion.li>
              ))}
            </ul>
          </motion.aside>
        </div>
      </section>

      {/* Pagination */}
      {totalPages > 1 && (
        <motion.div
          className="flex justify-center mt-8 md:mt-10 space-x-1 md:space-x-2 px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {[...Array(totalPages)].map((_, i) => (
            <motion.button
              key={i + 1}
              onClick={() => paginate(i + 1)}
              className={`px-3 py-1 md:px-4 md:py-2 border rounded text-sm md:text-base transition-colors duration-300 ${
                currentPage === i + 1
                  ? 'bg-black text-white border-[#F5AA21]'
                  : 'bg-white text-[#F5AA21] border-black'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {i + 1}
            </motion.button>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default Blog;