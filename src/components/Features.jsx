import {
  FaRobot,
  FaCertificate,
  FaUserGraduate,
  FaHeadset
} from "react-icons/fa";

export default function Features() {

  const features = [
    {
      title: "Interactive Missions",
      icon: <FaRobot />
    },
    {
      title: "AI Career Mentor",
      icon: <FaUserGraduate />
    },
    {
      title: "Verified Certificates",
      icon: <FaCertificate />
    },
    {
      title: "24/7 Expert Help",
      icon: <FaHeadset />
    }
  ];

  return (
    <section className="py-20">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Why EduStream?
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">

          {features.map((item,index)=>(
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow"
            >
              <div className="text-3xl text-blue-900">
                {item.icon}
              </div>

              <h3 className="mt-4 font-semibold">
                {item.title}
              </h3>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}