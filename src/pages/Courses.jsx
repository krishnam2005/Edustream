import React, { useState } from "react";
import { FaSearch, FaFilter, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion } from "framer-motion";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import CourseCard from "../components/CourseCard";

export default function Courses() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "AI", "Programming", "Engineering", "Data Science"];
  const levels = ["Beginner", "Intermediate", "Advanced"];

  const courses = [
    {
      id: 1,
      title: "AI Interface Design",
      category: "AI",
      price: "$84",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    },
    {
      id: 2,
      title: "Neural Programming",
      category: "Programming",
      price: "$95",
      rating: "4.8",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    },
    {
      id: 3,
      title: "Machine Learning",
      category: "AI",
      price: "$120",
      rating: "4.7",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    },
    {
      id: 4,
      title: "Deep Space Engineering",
      category: "Engineering",
      price: "$150",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    },
    {
      id: 5,
      title: "Data Science Fundamentals",
      category: "Data Science",
      price: "$75",
      rating: "4.6",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    },
    {
      id: 6,
      title: "Advanced React Patterns",
      category: "Programming",
      price: "$110",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
    },
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || course.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Layout>
      <PageHeader 
        title="Find Your Next Mission" 
        description="Explore our catalog of premium courses and start learning today."
      />

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <div className="w-full lg:w-64 flex-shrink-0 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <FaFilter className="text-gray-400" />
              <h2 className="font-bold text-lg text-slate-800">Filters</h2>
            </div>
            
            <div className="mb-6">
              <div className="relative">
                <FaSearch className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-slate-700 mb-3">Category</h3>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="category"
                      checked={activeCategory === cat}
                      onChange={() => setActiveCategory(cat)}
                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500 cursor-pointer" 
                    />
                    <span className={`text-sm group-hover:text-slate-900 transition-colors ${activeCategory === cat ? "text-slate-900 font-medium" : "text-gray-600"}`}>{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-slate-700 mb-3">Difficulty</h3>
              <div className="flex flex-wrap gap-2">
                {levels.map((level) => (
                  <button key={level} className="text-xs bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full hover:bg-slate-200 hover:text-slate-800 transition-colors font-medium">
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-slate-700 mb-3">Price Range</h3>
              <input type="range" className="w-full accent-blue-600" min="0" max="200" defaultValue="200" />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Free</span>
                <span>$200+</span>
              </div>
            </div>

          </div>
        </div>

        {/* Course Grid */}
        <div className="flex-1">
          {filteredCourses.length > 0 ? (
            <motion.div 
              layout
              className="grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6"
            >
              {filteredCourses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <CourseCard {...course} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="bg-white p-12 rounded-xl shadow-sm text-center border border-gray-100">
              <h3 className="text-xl font-bold text-gray-700">No courses found</h3>
              <p className="text-gray-500 mt-2">Try adjusting your filters or search term.</p>
              <button 
                onClick={() => { setSearch(""); setActiveCategory("All"); }}
                className="mt-6 text-blue-600 font-semibold hover:text-blue-800"
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* Pagination UI */}
          {filteredCourses.length > 0 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <button className="p-2 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 disabled:opacity-50 transition-colors">
                <FaChevronLeft />
              </button>
              <button className="w-10 h-10 rounded-lg bg-blue-600 text-white font-medium shadow">1</button>
              <button className="w-10 h-10 rounded-lg text-gray-600 hover:bg-slate-100 font-medium transition-colors">2</button>
              <button className="w-10 h-10 rounded-lg text-gray-600 hover:bg-slate-100 font-medium transition-colors">3</button>
              <span className="text-gray-400 px-1">...</span>
              <button className="w-10 h-10 rounded-lg text-gray-600 hover:bg-slate-100 font-medium transition-colors">8</button>
              <button className="p-2 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                <FaChevronRight />
              </button>
            </div>
          )}
        </div>

      </div>
    </Layout>
  );
}