import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-cyan-50">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div>

            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm">
              New Web Dev Bootcamp 2024
            </span>

            <h1 className="text-5xl font-bold mt-6 leading-tight">
              Master the Skills of the
              <span className="text-blue-900">
                {" "}Future
              </span>
            </h1>

            <p className="text-gray-600 mt-6">
              Learn industry-leading skills with AI-powered courses and expert mentors.
            </p>

            <div className="flex gap-4 mt-8">

              <Link to="/courses" className="bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold">
                Start Learning
              </Link>

              <a href="#courses" className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                View Syllabus
              </a>

            </div>

          </div>

          <div>

            <img
              src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4"
              className="rounded-2xl shadow-xl w-full"
            />

          </div>

        </div>

      </div>

    </section>
  );
}