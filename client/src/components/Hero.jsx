import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">

      <span className="px-4 py-2 rounded-full bg-blue-600/20 text-blue-400 mb-6">
        AI Powered Cyber Security Platform
      </span>

      <h1 className="text-6xl md:text-7xl font-bold max-w-5xl leading-tight">
        Detect Scams Before
        They Cost You Money
      </h1>

      <p className="mt-8 text-xl text-gray-400 max-w-3xl">
        Analyze messages, emails, URLs and screenshots
        using AI-driven fraud detection and threat intelligence.
      </p>

      <div className="flex gap-4 mt-10">
        <Link
          to="/dashboard"
          className="bg-blue-600 px-8 py-4 rounded-xl"
        >
          Start Analysis
        </Link>

        <button className="border border-gray-700 px-8 py-4 rounded-xl">
          Learn More
        </button>
      </div>

    </section>
  );
}

export default Hero;

