const SourceCitation = ({ sources }) => (
  <div className="mt-2 text-xs text-gray-400">
    <p className="font-semibold">Sources:</p>
    <ul className="list-disc list-inside">
      {sources.map((src, idx) => (
        <li key={idx}>{src}</li>
      ))}
    </ul>
  </div>
);

export default SourceCitation;
