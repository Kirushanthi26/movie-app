import { useEffect, useState } from "react";
import type { Movie } from "../types/movie";
import { updateSearchCount } from "../lib/appwrite";

const API_BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

type UseFetchMoviesProps = {
  search: string;
};

export const useFetchMovies = ({ search }: UseFetchMoviesProps) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMovies = async (search: string) => {
    setLoading(true);

    const url = search
      ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(search)}`
      : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

    try {
      const response = await fetch(url, API_OPTIONS);

      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }

      const data = await response.json();
      setMovies(data.results);

      if (search && data.results.length > 0) {
        await updateSearchCount(search, data.results[0]);
      }
    } catch (error) {
      setError("Failed to fetch movies. please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(search);
  }, [search]);

  return { movies, loading, error };
};
