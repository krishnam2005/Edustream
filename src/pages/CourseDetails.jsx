import React, { useState } from "react";
import { FaCheckCircle, FaPlayCircle, FaLock, FaFileAlt, FaDownload, FaPaperPlane, FaUserCircle, FaTrophy } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "../components/Layout";
import ProgressBar from "../components/ProgressBar";

export default function CourseDetails() {
  const [activeTab, setActiveTab] = useState("overview");
  const [notes, setNotes] = useState("");

  const lessons = [
    { title: "Introduction to AI Interfaces", duration: "10:24", status: "completed" },
    { title: "Getting Started with the Tools", duration: "15:45", status: "completed" },
    { title: "Core Concepts of Modern UI", duration: "22:10", status: "completed" },
    { title: "Hands-on Project: Wireframing", duration: "45:00", status: "playing" },
    { title: "Advanced Components", duration: "30:15", status: "locked" },
    { title: "Final Assessment", duration: "1:00:00", status: "locked" },
  ];

  const resources = [
    { title: "Design System Guide", type: "PDF", size: "2.4 MB" },
    { title: "AI Workflow Cheatsheet", type: "PDF", size: "1.1 MB" },
    { title: "Starter Project Files", type: "ZIP", size: "15.8 MB" },
  ];

  const discussions = [
    { author: "Alex Johnson", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704a", time: "2 hours ago", text: "Does anyone have issues with the alignment in the project files?" },
    { author: "Sarah Smith", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704b", time: "1 hour ago", text: "Make sure you set flex-col on the parent container!" },
  ];

  return (
    <Layout>
      <div className="grid lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          
          {/* Video Player Section */}
          <div className="bg-black rounded-2xl overflow-hidden shadow-lg relative aspect-video">
            <video controls className="w-full h-full object-cover">
              <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
              Your browser does not support HTML video.
            </video>
          </div>

          {/* Title Area */}
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded uppercase">AI & Design</span>
              <span className="text-gray-500 text-sm">Intermediate Level</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800">AI Interface Design</h1>
            <p className="text-gray-600 mt-2 text-lg">Learn modern interface design using AI-powered workflows to build scalable, beautiful applications.</p>
          </div>

          {/* Tabs Navigation */}
          <div className="border-b border-gray-200">
            <div className="flex gap-6 overflow-x-auto pb-[-1px]">
              {["overview", "curriculum", "notes", "resources", "discussion"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-2 whitespace-nowrap border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab 
                      ? "border-blue-600 text-blue-600" 
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8"
              >
                
                {activeTab === "overview" && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-xl font-bold text-slate-800 mb-3">About this course</h2>
                      <p className="text-gray-600 leading-relaxed">
                        This comprehensive course bridges the gap between traditional interface design and modern AI capabilities. You'll learn how to leverage generative AI to create design systems, wireframes, and production-ready components.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 mb-2">What you'll learn</h3>
                      <ul className="grid sm:grid-cols-2 gap-3">
                        {["AI-assisted wireframing", "Component architecture", "Color theory with AI", "Responsive layouts", "Prototyping tools", "Developer handoff"].map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-gray-600">
                            <FaCheckCircle className="text-green-500" /> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === "curriculum" && (
                  <div>
                    <h2 className="text-xl font-bold text-slate-800 mb-4">Course Curriculum</h2>
                    <div className="space-y-3">
                      {lessons.map((lesson, idx) => (
                        <div key={idx} className={`flex items-center justify-between p-4 rounded-xl border ${lesson.status === 'playing' ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-100 hover:border-gray-200'}`}>
                          <div className="flex items-center gap-4">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
                              {lesson.status === 'completed' && <FaCheckCircle className="text-green-500 text-xl" />}
                              {lesson.status === 'playing' && <FaPlayCircle className="text-blue-600 text-xl" />}
                              {lesson.status === 'locked' && <FaLock className="text-gray-300" />}
                            </div>
                            <div>
                              <h4 className={`font-semibold ${lesson.status === 'locked' ? 'text-gray-400' : 'text-slate-700'}`}>{lesson.title}</h4>
                            </div>
                          </div>
                          <span className="text-sm text-gray-500 font-medium">{lesson.duration}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "notes" && (
                  <div className="flex flex-col h-full">
                    <h2 className="text-xl font-bold text-slate-800 mb-4">Personal Notes</h2>
                    <p className="text-sm text-gray-500 mb-4">These notes are private and saved automatically to your profile.</p>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Type your insights, code snippets, or thoughts here..."
                      className="w-full flex-1 min-h-[250px] p-4 bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition-shadow"
                    />
                    <div className="mt-4 flex justify-end">
                      <button className="bg-blue-900 text-white px-6 py-2.5 rounded-lg hover:bg-blue-800 transition-colors font-medium">Save Notes</button>
                    </div>
                  </div>
                )}

                {activeTab === "resources" && (
                  <div>
                    <h2 className="text-xl font-bold text-slate-800 mb-4">Downloadable Resources</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {resources.map((res, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:shadow-md transition-shadow group cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                              <FaFileAlt />
                            </div>
                            <div>
                              <h4 className="font-semibold text-slate-700 group-hover:text-blue-600 transition-colors">{res.title}</h4>
                              <p className="text-xs text-gray-500">{res.type} • {res.size}</p>
                            </div>
                          </div>
                          <button className="text-gray-400 group-hover:text-blue-600 transition-colors">
                            <FaDownload />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "discussion" && (
                  <div>
                    <h2 className="text-xl font-bold text-slate-800 mb-6">Course Discussion</h2>
                    
                    {/* Add comment */}
                    <div className="flex gap-4 mb-8">
                      <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="You" className="w-10 h-10 rounded-full" />
                      <div className="flex-1 relative">
                        <textarea 
                          placeholder="Ask a question or share a thought..." 
                          className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[80px] resize-none"
                        ></textarea>
                        <button className="absolute bottom-3 right-3 text-blue-600 hover:text-blue-800 bg-blue-100 p-2 rounded-lg">
                          <FaPaperPlane size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Comments list */}
                    <div className="space-y-6">
                      {discussions.map((msg, idx) => (
                        <div key={idx} className="flex gap-4">
                          <img src={msg.avatar} alt={msg.author} className="w-10 h-10 rounded-full" />
                          <div className="flex-1">
                            <div className="bg-slate-50 rounded-xl rounded-tl-none p-4 border border-gray-100">
                              <div className="flex justify-between items-start mb-1">
                                <h4 className="font-semibold text-sm text-slate-800">{msg.author}</h4>
                                <span className="text-xs text-gray-400">{msg.time}</span>
                              </div>
                              <p className="text-gray-600 text-sm">{msg.text}</p>
                            </div>
                            <div className="flex gap-4 mt-2 ml-2">
                              <button className="text-xs font-semibold text-gray-500 hover:text-blue-600 transition-colors">Reply</button>
                              <button className="text-xs font-semibold text-gray-500 hover:text-blue-600 transition-colors">Helpful</button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          
          {/* Progress Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <h2 className="font-bold text-lg text-slate-800 mb-4">Your Progress</h2>
            
            <div className="flex items-end justify-between mb-2">
              <span className="text-3xl font-bold text-slate-800">50<span className="text-xl text-gray-400">%</span></span>
              <span className="text-sm font-medium text-gray-500 mb-1">3 / 6 Lessons</span>
            </div>
            
            <ProgressBar progress={50} className="mb-6 h-2" />
            
            <button className="w-full bg-blue-900 text-white font-semibold py-3 rounded-lg hover:bg-blue-800 transition-colors flex justify-center items-center gap-2">
              <FaPlayCircle /> Continue Learning
            </button>
          </div>

          {/* Certificate Card */}
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl shadow-sm border border-blue-100 p-6 text-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-blue-600 text-2xl">
              <FaTrophy />
            </div>
            <h3 className="font-bold text-slate-800 mb-2">Earn a Certificate</h3>
            <p className="text-sm text-gray-600 mb-4">Complete all lessons and the final assessment to earn your verified certificate.</p>
            <div className="w-full bg-gray-200 h-2 rounded-full mb-2">
              <div className="bg-blue-600 h-full rounded-full" style={{ width: '50%' }}></div>
            </div>
            <span className="text-xs font-semibold text-blue-800 uppercase tracking-wide">50% to Certificate</span>
          </div>

        </div>
      </div>
    </Layout>
  );
}