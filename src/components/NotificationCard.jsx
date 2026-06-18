import React from "react";
import { FaCircle, FaBell } from "react-icons/fa";
import { motion } from "framer-motion";

export default function NotificationCard({ title, message, time, isRead }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-5 rounded-xl border flex gap-4 transition-colors duration-200 ${
        isRead ? "bg-white border-gray-100" : "bg-blue-50/50 border-blue-100"
      }`}
    >
      <div className={`mt-1 flex-shrink-0 ${isRead ? "text-gray-400" : "text-blue-600"}`}>
        <FaBell size={20} />
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-start gap-2">
          <h4 className={`font-semibold ${isRead ? "text-slate-700" : "text-slate-900"}`}>
            {title}
          </h4>
          {!isRead && <FaCircle className="text-blue-600 w-2.5 h-2.5 mt-1.5 flex-shrink-0" />}
        </div>
        <p className="text-gray-600 mt-1 text-sm md:text-base">{message}</p>
        <span className="text-sm text-gray-400 mt-2 block font-medium">{time}</span>
      </div>
    </motion.div>
  );
}
