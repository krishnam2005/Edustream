import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";

export default function Profile() {
  return (
    <Layout>
      <PageHeader 
        title="Profile" 
        description="Manage your personal information." 
      />

      <div className="max-w-4xl">
        <div className="bg-white rounded-xl shadow p-8">

          <div className="flex flex-col md:flex-row gap-8 items-center">

            <img
              src="https://i.pravatar.cc/200?u=a042581f4e29026704d"
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover border-4 border-blue-100"
            />

            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                John Doe
              </h1>

              <p className="text-gray-500 mt-1">
                AI & Software Engineering Student
              </p>

              <p className="mt-4 text-gray-600">
                Passionate about technology and lifelong learning. Enrolled in 12 courses with 5 certificates earned.
              </p>

              <div className="flex gap-6 mt-6">
                <div>
                  <span className="text-2xl font-bold text-blue-900">12</span>
                  <p className="text-sm text-gray-500">Courses</p>
                </div>
                <div>
                  <span className="text-2xl font-bold text-blue-900">5</span>
                  <p className="text-sm text-gray-500">Certificates</p>
                </div>
                <div>
                  <span className="text-2xl font-bold text-blue-900">84h</span>
                  <p className="text-sm text-gray-500">Learning</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </Layout>
  );
}