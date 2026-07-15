function Stats() {
  const stats = [
    {
      title: "50+",
      subtitle: "Scam Patterns"
    },
    {
      title: "99%",
      subtitle: "Detection Accuracy"
    },
    {
      title: "24/7",
      subtitle: "AI Monitoring"
    }
  ];

  return (
    <section className="py-20 px-10">
      <div className="grid md:grid-cols-3 gap-6">

        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-gray-900 p-8 rounded-2xl border border-gray-800 text-center"
          >
            <h2 className="text-4xl font-bold text-blue-500">
              {item.title}
            </h2>

            <p className="mt-3 text-gray-400">
              {item.subtitle}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Stats;