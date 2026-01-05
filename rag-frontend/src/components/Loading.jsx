const Loading = ({ text = "Loading..." }) => (
  <div className="flex items-center justify-center min-h-[100px]">
    <div className="flex flex-col items-center gap-3">
      <div className="w-10 h-10 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-yellow-300 text-sm font-medium">{text}</p>
    </div>
  </div>
);

export default Loading;
