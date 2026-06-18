import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";

export default function Certificates() {
  const certs = [
    { id: 1, title: "AI Engineering Certificate", date: "May 2024" },
    { id: 2, title: "Machine Learning Foundations", date: "March 2024" },
    { id: 3, title: "Cloud Architecture Professional", date: "January 2024" },
  ];

  return (
    <Layout>
      <PageHeader 
        title="Certificates" 
        description="Your earned certificates and achievements." 
      />

      <div className="grid md:grid-cols-3 gap-6">

        {certs.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition-shadow"
          >
            <h2 className="font-bold text-lg text-slate-800">
              {item.title}
            </h2>

            <p className="mt-2 text-gray-500 text-sm">
              Completed {item.date}
            </p>

            <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-semibold">
              Download
            </button>
          </div>
        ))}

      </div>
    </Layout>
  );
}