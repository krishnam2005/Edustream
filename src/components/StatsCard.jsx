import React from "react";
import { motion } from "framer-motion";

export default function StatsCard({ icon: Icon, title, value, subtitle, iconColorClass }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow duration-300"
    >
      <Icon className={`${iconColorClass} text-3xl`} />
      <h2 className="text-3xl font-bold mt-4 text-slate-800">{value}</h2>
      <p className="text-gray-500 font-medium">{title}</p>
      {subtitle && <p className="text-sm text-gray-400 mt-1">{subtitle}</p>}
    </motion.div>
  );
}
