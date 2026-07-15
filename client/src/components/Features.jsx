import {
  FaShieldAlt,
  FaRobot,
  FaSearch,
  FaChartLine
} from "react-icons/fa";

function Features() {
  const features = [
    {
      icon: <FaShieldAlt size={30} />,
      title: "Scam Detection",
      desc: "Detect phishing, fraud and scam messages instantly."
    },
    {
      icon: <FaRobot size={30} />,
      title: "AI Analysis",
      desc: "Get explainable AI-powered risk assessments."
    },
    {
      icon: <FaSearch size={30} />,
      title: "URL Investigation",
      desc: "Analyze suspicious websites and domains."
    },
    {
      icon: <FaChartLine size={30} />,
      title: "Threat Analytics",
      desc: "Visualize scam trends and threat statistics."
    }
  ];

  return (
    <section className="py-20 px-10">
      <h2 className="text-4xl font-bold text-center mb-12">
        Platform Features
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-gray-900 border border-gray-800 p-6 rounded-2xl hover:border-blue-500 transition"
          >
            <div className="text-blue-500">
              {feature.icon}
            </div>

            <h3 className="text-xl font-semibold mt-4">
              {feature.title}
            </h3>

            <p className="text-gray-400 mt-2">
              {feature.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;