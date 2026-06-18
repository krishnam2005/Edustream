import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

export default function CourseCard({ 
  id, 
  title, 
  lessons, 
  image, 
  progress, 
  category, 
  price, 
  rating,
  buttonText = "Resume Learning" 
}) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-xl shadow overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
      <div className="relative h-52">
        <img src={image} alt={title} className="h-full w-full object-cover" />
        {category && (
          <span className="absolute top-3 left-3 bg-blue-900/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            {category}
          </span>
        )}
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-xl text-slate-800 line-clamp-2">{title}</h3>
        
        {lessons && <p className="text-gray-500 mt-2">{lessons}</p>}

        {(rating || price) && (
          <div className="flex justify-between items-center mt-3">
            {rating && (
              <div className="flex items-center gap-1 text-yellow-500 font-medium">
                <FaStar /> {rating}
              </div>
            )}
            {price && (
              <span className="font-bold text-blue-900 text-lg">
                {price}
              </span>
            )}
          </div>
        )}

        {progress !== undefined && (
          <div className="mt-auto pt-4">
            <div className="bg-gray-200 h-3 rounded-full overflow-hidden">
              <div
                className="bg-blue-900 h-full rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-sm font-medium text-gray-500">
              {progress}% Completed
            </p>
          </div>
        )}

        <Link
          to={`/course/${id || 1}`}
          className={`mt-5 block w-full text-center py-3 rounded-lg transition-colors font-semibold ${
            progress === undefined ? "bg-blue-900 text-white hover:bg-blue-800" : "bg-blue-100 text-blue-900 hover:bg-blue-200"
          }`}
        >
          {progress === undefined ? "Enroll Now" : buttonText}
        </Link>
      </div>
    </motion.div>
  );
}
