const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 text-justify">
      <h2 className="text-3xl font-bold text-yellow-400 mb-6">
        About NELFUND AI | Nadi Solutions
      </h2>

      <p className="text-gray-300 mb-4">
        NELFUND AI | Nadi Solutions is an AI-powered assistant designed to help Nigerian
        students and citizens understand complex government policies, starting
        with the Student Loan (NELFUND) scheme.
      </p>

      <p className="text-gray-300 mb-4">
        Many official documents are long, technical, and difficult to understand.
        This platform simplifies them by allowing users to ask questions in
        plain language and receive accurate, source-backed answers.
      </p>

      <p className="text-gray-300 mb-6">
        The system is built using modern AI techniques such as Retrieval-Augmented
        Generation (RAG), ensuring responses are grounded in official documents
        rather than speculation.
      </p>

      <div className="bg-gray-900 border border-gray-800 rounded p-6 mb-6 text-justify">
        <h3 className="text-xl font-semibold text-yellow-300 mb-3">
          Project Goals
        </h3>

        <ul className="list-disc ml-6 text-gray-400 space-y-2">
          <li>Reduce misinformation about Nigerian policies</li>
          <li>Help students understand loan eligibility and requirements</li>
          <li>Provide transparent, verifiable answers</li>
          <li>Improve access to public policy information</li>
        </ul>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded p-6 text-justify">
        <h3 className="text-xl font-semibold text-yellow-300 mb-3">
          NCC Group Project
        </h3>

        <p className="text-gray-400 mb-3">
          This project is a group project submitted under the NCC program.
        </p>

        <ul className="list-disc ml-6 text-gray-400 space-y-2">
          <li>Naheemot Adebiyi - AI Engineer</li>
          <li>Abdulmalik Adedotun - AI Engineer</li>
          <li>Saka Idris Ajayi - AI Developer</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
