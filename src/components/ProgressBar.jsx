import React from "react";

export default function ProgressBar({ progress, colorClass = "bg-blue-900", className = "" }) {
  return (
    <div className={`w-full bg-gray-200 h-3 rounded-full overflow-hidden ${className}`}>
      <div
        className={`${colorClass} h-full transition-all duration-500`}
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      />
    </div>
  );
}
