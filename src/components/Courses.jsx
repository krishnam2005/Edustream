export default function Courses() {

  const courses = [
    {
      title:"AI Interface Design",
      price:"$84"
    },
    {
      title:"Neural Programming",
      price:"$95"
    },
    {
      title:"Deep Space Engineering",
      price:"$120"
    }
  ];

  return (

    <section className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold">
          Featured Learning Paths
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">

          {courses.map((course,index)=>(

            <div
              key={index}
              className="border rounded-xl overflow-hidden"
            >

              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
                className="h-48 w-full object-cover"
              />

              <div className="p-5">

                <h3 className="font-bold text-xl">
                  {course.title}
                </h3>

                <p className="mt-3 text-blue-900 font-bold">
                  {course.price}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}