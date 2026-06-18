export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-16">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-10">

          <div>
            <h2 className="text-2xl font-bold">
              EduStream
            </h2>

            <p className="text-gray-400 mt-4">
              Learn the skills of tomorrow today.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>Courses</li>
              <li>Features</li>
              <li>Pricing</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">
              Support
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>Help Center</li>
              <li>Contact</li>
              <li>FAQs</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">
              Newsletter
            </h3>

            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 rounded bg-slate-800"
            />
          </div>

        </div>

      </div>

    </footer>
  );
}