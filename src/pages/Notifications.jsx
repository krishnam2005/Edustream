import React from "react";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import NotificationCard from "../components/NotificationCard";
import { motion } from "framer-motion";

export default function Notifications() {
  const notifications = [
    {
      id: 1,
      title: "New Course Available",
      message: "The advanced 'AI Interface Design' course is now available. Start learning today!",
      time: "2 hours ago",
      isRead: false,
    },
    {
      id: 2,
      title: "Assignment Graded",
      message: "Your assignment for 'Neural Programming' has been graded. You scored 95/100.",
      time: "5 hours ago",
      isRead: false,
    },
    {
      id: 3,
      title: "Certificate Earned",
      message: "Congratulations! You have successfully completed the 'Machine Learning' course and earned a certificate.",
      time: "1 day ago",
      isRead: true,
    },
    {
      id: 4,
      title: "System Update",
      message: "EduStream will undergo scheduled maintenance on Sunday at 2 AM EST.",
      time: "3 days ago",
      isRead: true,
    },
  ];

  return (
    <Layout>
      <PageHeader 
        title="Notifications" 
        description="Stay updated with your courses and assignments."
      >
        <button className="text-blue-600 font-medium hover:text-blue-800 text-sm md:text-base">
          Mark all as read
        </button>
      </PageHeader>

      <div className="max-w-4xl">
        {notifications.length > 0 ? (
          <div className="flex flex-col gap-4">
            {notifications.map((notification, index) => (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <NotificationCard {...notification} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 rounded-xl border border-dashed border-gray-300 text-center">
            <h3 className="text-xl font-semibold text-gray-700">No new notifications</h3>
            <p className="text-gray-500 mt-2">You're all caught up!</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
