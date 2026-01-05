import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white px-4">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center min-h-[60vh]">
        <h1 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-6">
          🎓 NELFUND AI | Nadi Solutions
        </h1>

        <p className="text-gray-300 text-lg md:text-xl mb-6 max-w-2xl">
          An AI-powered assistant to help Nigerian students understand,
          explore, and navigate NELFUND loans, eligibility requirements,
          and application processes with ease.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/chat"
            className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
          >
            Start Chat
          </Link>

          <Link
            to="/eligibility"
            className="border border-yellow-400 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 hover:text-black transition"
          >
            Check Eligibility
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="mt-16 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <div className="bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-yellow-400 mb-2">
            Eligibility Check
          </h3>
          <p className="text-gray-300">
            Quickly find out if you qualify for NELFUND loans with simple
            questions.
          </p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-yellow-400 mb-2">
            Document Guidance
          </h3>
          <p className="text-gray-300">
            Understand all required documents and forms needed to apply.
          </p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-yellow-400 mb-2">
            AI Assistance
          </h3>
          <p className="text-gray-300">
            Ask questions in plain language and get accurate, source-backed
            answers.
          </p>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="mt-16 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-yellow-400 mb-6">
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="font-semibold text-yellow-300 mb-2">1. Ask a Question</h3>
            <p className="text-gray-300">
              Type your question about NELFUND loans, eligibility, or
              application process.
            </p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="font-semibold text-yellow-300 mb-2">2. AI Processes</h3>
            <p className="text-gray-300">
              The AI retrieves information from official documents and
              guidelines.
            </p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="font-semibold text-yellow-300 mb-2">3. Get Accurate Answers</h3>
            <p className="text-gray-300">
              Receive clear, source-backed answers to help you make informed
              decisions.
            </p>
          </div>
        </div>
      </div>

      {/* Call-to-Action Section */}
      <div className="mt-16 max-w-3xl mx-auto text-center py-12 bg-gray-800 rounded-lg">
        <h2 className="text-3xl font-bold text-yellow-400 mb-4">
          Ready to Explore?
        </h2>
        <p className="text-gray-300 mb-6">
          Start chatting with NELFUND AI to get instant answers about your
          student loan eligibility and application process.
        </p>
        <Link
          to="/chat"
          className="bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
        >
          Start Chat Now
        </Link>
      </div>
    </div>
  );
};

export default Home;
