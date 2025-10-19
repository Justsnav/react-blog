import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 py-6 mt-10">
      <div className="container mx-auto text-center">
        <p>© {new Date().getFullYear()} MyBlog. All rights reserved.</p>
        <p className="text-sm mt-1">
          Built with ❤️ by <span className="text-blue-400">Abhinav Kumar</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
