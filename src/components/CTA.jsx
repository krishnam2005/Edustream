import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="py-24 bg-blue-900 text-white">

      <div className="max-w-5xl mx-auto text-center px-6">

        <h2 className="text-5xl font-bold">
          Ready To Build Your Future?
        </h2>

        <p className="mt-6 text-lg text-blue-100">
          Join thousands of students learning cutting-edge skills.
        </p>

        <div className="mt-10 flex justify-center gap-4 flex-wrap">

          <Link to="/register" className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Enroll Now
          </Link>

          <Link to="/login" className="border border-white px-8 py-3 rounded-lg hover:bg-white/10 transition-colors font-medium">
            Schedule Call
          </Link>

        </div>

      </div>

    </section>
  );
}