import { Link } from "react-router-dom";
import { FaGoogle, FaGithub } from "react-icons/fa";

export default function LoginForm() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* Left Side */}
      <div className="hidden lg:flex bg-blue-900 text-white items-center justify-center p-12">

        <div>
          <h1 className="text-5xl font-bold">
            Welcome Back
          </h1>

          <p className="mt-5 text-lg text-blue-100">
            Continue your learning journey.
          </p>
        </div>

      </div>

      {/* Right Side */}
      <div className="flex items-center justify-center p-8">

        <div className="w-full max-w-md">

          <h2 className="text-3xl font-bold mb-8">
            Sign In
          </h2>

          <input
            type="email"
            placeholder="Email"
            className="w-full border p-3 rounded-lg mb-4"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border p-3 rounded-lg mb-4"
          />

          <button className="w-full bg-blue-900 text-white py-3 rounded-lg">
            Login
          </button>

          <div className="mt-6 space-y-3">

            <button className="w-full border py-3 rounded-lg flex justify-center items-center gap-2">
              <FaGoogle />
              Continue with Google
            </button>

            <button className="w-full border py-3 rounded-lg flex justify-center items-center gap-2">
              <FaGithub />
              Continue with GitHub
            </button>

          </div>

          <p className="text-center mt-6">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-blue-900"
            >
              Register
            </Link>
          </p>

        </div>

      </div>

    </div>
  );
}