import { useState, useEffect } from "react";
import { getTrendingMovies } from "../lib/appwrite";

const useGetTrendingMovies = () => {
  const [trendingMovies, setTrendingMovies] = useState([]);

  useEffect(() => {
    const fetchTrendingMovies = async () => {
      try {
        const movies = await getTrendingMovies();
        setTrendingMovies(movies);
      } catch (error) {
        console.log("Failed to fetch trending movies. please try again later.");
      }
    };

    fetchTrendingMovies();
  }, []);

  return { trendingMovies };
};

export default useGetTrendingMovies;
