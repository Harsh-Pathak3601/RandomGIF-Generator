import React, { useEffect, useState } from "react";
import axios from "axios";

const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;

const Random = () => {
  const [gif, setGif] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchData = async () => {
    // Guard: API key missing
    if (!API_KEY) {
      setError("Giphy API key is missing");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "https://api.giphy.com/v1/gifs/random",
        {
          params: {
            api_key: API_KEY,
          },
        }
      );

      const gifUrl =
        response?.data?.data?.images?.downsized_large?.url;

      if (!gifUrl) {
        throw new Error("GIF not found");
      }

      setGif(gifUrl);
    } catch (err) {
      console.error("Error fetching GIF:", err);
      setError("Failed to load GIF");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="w-1/2 min-h-[360px] bg-green-500 rounded-xl border-2 border-black flex flex-col items-center justify-between py-4 mt-4 shadow-lg">
      
      <h1 className="text-2xl underline uppercase font-bold text-center">
        A Random GIF
      </h1>

      {/* Content */}
      <div className="flex items-center justify-center h-[220px] w-full">
        {loading && (
          <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        )}

        {!loading && gif && (
          <img
            src={gif}
            alt="Random Gif"
            className="max-h-full object-contain rounded-lg"
          />
        )}

        {!loading && error && (
          <p className="text-red-800 font-semibold">{error}</p>
        )}
      </div>

      <button
        onClick={fetchData}
        className="w-9/12 bg-purple-300 hover:bg-purple-400 transition-all text-lg py-2 rounded-lg font-semibold"
      >
        Generate
      </button>
    </div>
  );
};

export default Random;
