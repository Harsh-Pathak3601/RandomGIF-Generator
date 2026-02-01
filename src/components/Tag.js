import React, { useState } from "react";
import axios from "axios";

const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;

const Tag = () => {
  const [tag, setTag] = useState("");
  const [gif, setGif] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchGif() {
    if (!tag.trim()) return;

    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "https://api.giphy.com/v1/gifs/search",
        {
          params: {
            api_key: API_KEY,
            q: tag,
            limit: 1,
          },
        }
      );

      setGif(response.data.data[0].images.downsized_large.url);
    } catch (err) {
      console.error(err);
      setError("Failed to load GIF");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-1/2 min-h-[380px] bg-blue-500 rounded-xl border-2 border-black flex flex-col items-center justify-between py-4 mt-6 shadow-lg">
      
      
      <h1 className="text-2xl underline uppercase font-bold text-center">
        {tag ? `Random ${tag} GIF` : "Generate GIF by Tag"}
      </h1>

      <div className="flex items-center justify-center h-[220px] w-full">
        {loading && (
          <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        )}

        {!loading && gif && (
          <img
            src={gif}
            alt={`${tag} gif`}
            className="max-h-full object-contain"
          />
        )}

        {!loading && error && (
          <p className="text-red-700 font-semibold">{error}</p>
        )}
      </div>

      <input
        type="text"
        value={tag}
        onChange={(e) => setTag(e.target.value)}
        placeholder="Enter a tag (e.g. Funny, cat)"
        className="w-9/12 px-3 py-2 rounded-md outline-none border border-black"
      />

      <button
        onClick={fetchGif}
        className="w-9/12 bg-purple-300 hover:bg-purple-400 transition-all text-lg py-2 rounded-lg font-semibold mt-3"
      >
        Generate
      </button>
    </div>
  );
};

export default Tag;