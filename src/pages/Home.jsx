import React from "react";
import { Link } from "react-router-dom";
import BlogCard from "../components/BlogCard";
import blogs from "../data/blogs";

const Home = () => {
  return (
    <section>
      <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">
        📝 Latest Blog Posts
      </h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <Link key={blog.id} to={`/blog/${blog.id}`}>
            <BlogCard {...blog} />
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Home;
