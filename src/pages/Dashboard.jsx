import React from "react";
import {
  FaBook,
  FaClock,
  FaCertificate,
  FaChartLine,
  FaFire,
  FaPlayCircle,
  FaArrowRight
} from "react-icons/fa";
import { motion } from "framer-motion";

import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import StatsCard from "../components/StatsCard";
import CourseCard from "../components/CourseCard";

export default function Dashboard() {
  const courses = [
    {
      id: 1,
      title: "AI Interface Design",
      progress: 65,
      lessons: "12/18 Lessons",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    },
    {
      id: 2,
      title: "Neural Programming",
      progress: 40,
      lessons: "8/20 Lessons",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    },
    {
      id: 3,
      title: "Machine Learning",
      progress: 85,
      lessons: "17/20 Lessons",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    },
  ];

  const upcomingLessons = [
    { title: "Introduction to React Context", time: "Today, 2:00 PM", course: "Advanced React" },
    { title: "Building APIs with Node.js", time: "Tomorrow, 10:00 AM", course: "Backend Foundations" },
  ];

  const recentActivity = [
    { action: "Completed lesson 'State Management'", time: "2 hours ago" },
    { action: "Started course 'AI Interface Design'", time: "Yesterday" },
    { action: "Earned badge 'Fast Learner'", time: "2 days ago" },
  ];

  return (
    <Layout>
      <PageHeader 
        title="Welcome Back 👋" 
        description="Continue mastering your skills and pick up where you left off."
      />

      {/* Stats */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8"
      >
        <StatsCard icon={FaBook} title="Courses Enrolled" value="12" iconColorClass="text-blue-600" />
        <StatsCard icon={FaClock} title="Learning Hours" value="84h" iconColorClass="text-green-600" />
        <StatsCard icon={FaCertificate} title="Certificates" value="5" iconColorClass="text-purple-600" />
        <StatsCard icon={FaChartLine} title="Completion Rate" value="92%" iconColorClass="text-orange-600" />
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Main Content Area (Left 2 columns) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Continue Learning */}
          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Continue Learning</h2>
              <button className="text-blue-600 font-semibold hover:text-blue-800 transition-colors">
                View All
              </button>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {courses.slice(0, 2).map((course, index) => (
                <CourseCard key={index} {...course} />
              ))}
            </div>
          </motion.section>

          {/* Recommended For You */}
          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden"
          >
            <div className="relative z-10 md:w-2/3">
              <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Recommended</span>
              <h2 className="text-3xl font-bold mt-4 mb-3">Advanced AI Engineering</h2>
              <p className="text-blue-100 mb-6 text-sm md:text-base leading-relaxed">
                Learn production-grade AI systems, vector databases, RAG pipelines, LLM deployment, and cloud AI infrastructure.
              </p>
              <button className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2">
                Explore Course <FaArrowRight />
              </button>
            </div>
            {/* Decorative background element */}
            <div className="absolute right-0 bottom-0 opacity-20 pointer-events-none transform translate-x-1/4 translate-y-1/4">
              <FaBook size={250} />
            </div>
          </motion.section>
        </div>

        {/* Right Sidebar Area */}
        <div className="space-y-6">
          
          {/* Learning Streak */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow p-6 border-t-4 border-orange-500"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg text-slate-800">Learning Streak</h3>
              <FaFire className="text-orange-500 text-2xl" />
            </div>
            <div className="flex items-end gap-2">
              <span className="text-4xl font-bold text-slate-800">14</span>
              <span className="text-gray-500 font-medium mb-1">Days</span>
            </div>
            <p className="text-sm text-gray-500 mt-2">You're doing great! Complete a lesson today to keep it going.</p>
          </motion.div>

          {/* Upcoming Lessons */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow p-6"
          >
            <h3 className="font-bold text-lg text-slate-800 mb-4">Upcoming Lessons</h3>
            <div className="space-y-4">
              {upcomingLessons.map((lesson, idx) => (
                <div key={idx} className="flex gap-3 group cursor-pointer">
                  <div className="mt-1">
                    <FaPlayCircle className="text-blue-600 group-hover:text-blue-800 transition-colors text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-700 group-hover:text-blue-600 transition-colors line-clamp-1">{lesson.title}</h4>
                    <p className="text-sm text-gray-500">{lesson.course}</p>
                    <p className="text-xs text-gray-400 mt-1">{lesson.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl shadow p-6"
          >
            <h3 className="font-bold text-lg text-slate-800 mb-4">Recent Activity</h3>
            <div className="relative border-l-2 border-gray-200 ml-3 space-y-6">
              {recentActivity.map((activity, idx) => (
                <div key={idx} className="relative pl-6">
                  <span className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-blue-500 ring-4 ring-white"></span>
                  <p className="text-sm text-slate-700 font-medium">{activity.action}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </Layout>
  );
}