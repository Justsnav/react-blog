import React from "react";
import { useParams, Link } from "react-router-dom";
import blogs from "../data/blogs";

const BlogDetail = () => {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === parseInt(id));

  if (!blog) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold text-gray-700">Blog Not Found</h2>
        <Link to="/" className="text-blue-600 underline mt-4 block">
          ← Go Back Home
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto bg-white shadow-md rounded-xl p-8">
      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-64 object-cover rounded-lg mb-6"
      />
      <h1 className="text-4xl font-bold text-gray-800 mb-4">{blog.title}</h1>
      <p className="text-gray-500 mb-6">
        ✍️ {blog.author} • {blog.date}
      </p>
      <p className="text-gray-700 leading-relaxed">{blog.content}</p>

      <Link
        to="/"
        className="mt-8 inline-block text-blue-600 font-medium underline"
      >
        ← Back to Blogs
      </Link>
    </article>
  );
};

export default BlogDetail;
