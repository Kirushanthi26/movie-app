import { useState, useEffect } from "react";
import { getTrendingMovies } from "../lib/appwrite";

const useGetTrendingMovies = () => {
  const [trendingMovies, setTrendingMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTrendingMovies = async () => {
      try {
        const movies = await getTrendingMovies();
        setTrendingMovies(movies || []);
      } catch (error) {
        setError("Failed to fetch trending movies. please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingMovies();
  }, []);

  return { trendingMovies, isLoading: loading, isError: error };
};

export default useGetTrendingMovies;
