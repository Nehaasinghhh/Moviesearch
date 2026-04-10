import { useState } from "react";

const Searchbar = ({ onSearch }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSearch(input);
  };

  return (
    <form onSubmit={handleSubmit} className="flex justify-center my-5">
      <input
        type="text"
        placeholder="Search Movie..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="border px-4 py-2 w-1/2"
      />
      <button className="bg-purple-400 text-purple-800 px-4 border px-4 py-2">
        Search
      </button>
    </form>
  );
};

export default Searchbar;