import React from "react";

const BlogCard = ({ title, description, image, author, date }) => {
  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-5">
        <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
        <p className="text-gray-600 mt-2">{description}</p>
        <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
          <span>✍️ {author}</span>
          <span>📅 {date}</span>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
