import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";

export default function MyCourses() {

  const courses = [
    { id: 1, title: "AI Interface Design", progress: 65, lessons: "12/18 Lessons" },
    { id: 2, title: "Machine Learning", progress: 85, lessons: "17/20 Lessons" },
    { id: 3, title: "Neural Programming", progress: 40, lessons: "8/20 Lessons" },
    { id: 4, title: "Cloud Computing", progress: 20, lessons: "4/20 Lessons" },
  ];

  return (
    <Layout>
      <PageHeader 
        title="My Courses" 
        description="Continue where you left off." 
      />

      <div className="grid md:grid-cols-2 gap-6">

        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow"
          >
            <h2 className="font-bold text-xl text-slate-800">
              {course.title}
            </h2>

            <p className="text-gray-500 mt-2 text-sm">{course.lessons}</p>

            <div className="mt-4 bg-gray-200 h-3 rounded-full overflow-hidden">
              <div
                className="bg-blue-900 h-full rounded-full transition-all duration-500"
                style={{ width: `${course.progress}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-gray-500">{course.progress}% Completed</p>

            <Link to={`/course/${course.id}`} className="mt-4 inline-block bg-blue-900 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition-colors font-semibold">
              Continue
            </Link>
          </div>
        ))}

      </div>
    </Layout>
  );
}