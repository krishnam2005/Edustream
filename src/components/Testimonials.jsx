export default function Testimonials() {
  const reviews = [
    {
      name: "Sarah Johnson",
      role: "Frontend Developer",
      review:
        "EduStream completely transformed my career. The courses are amazing."
    },
    {
      name: "Michael Chen",
      role: "Data Scientist",
      review:
        "The AI mentor feature helped me land my dream job."
    },
    {
      name: "Emma Wilson",
      role: "UI Designer",
      review:
        "Best learning platform I have ever used."
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Success Stories
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow"
            >
              <h3 className="font-bold">
                {review.name}
              </h3>

              <p className="text-sm text-gray-500">
                {review.role}
              </p>

              <p className="mt-4 text-gray-600">
                {review.review}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}