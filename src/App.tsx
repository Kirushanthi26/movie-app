import { useState } from "react";
import Hero from "./assets/hero.png";
import Search from "./components/Search";
import { useFetchMovies } from "./hooks/useFetchMovies";
import Spinner from "./components/Spinner";
import MovieCard from "./components/MovieCard";
import useDebounce from "./hooks/useDebounce";
import useGetTrendingMovies from "./hooks/useGetTrendingMovies";

export default function App() {
  const [search, setSearch] = useState<string>("");
  const { debounceValue } = useDebounce<string>(search);
  const { trendingMovies, isLoading, isError } = useGetTrendingMovies();
  const handleSearch = (search: string) => {
    setSearch(search);
  };

  const { movies, loading, error } = useFetchMovies({ search: debounceValue });

  return (
    <main>
      <div className="pattern" />
      <div className="wrapper">
        <header>
          <img src={Hero} alt="Hero" />
          <h1>
            Find <span className="text-gradient">Movies</span> You'll Enjoy
            Without the Hassle
          </h1>
        </header>

        <Search onSearch={handleSearch} searchTerm={search} />

        {isLoading ? (
          <Spinner />
        ) : isError ? (
          <p className="text-white text-2xl font-bold">Error: {isError}</p>
        ) : (
          <section className="trending">
            <h2 className="mt-10">Trending Movies</h2>
            <ul>
              {trendingMovies?.map((movie: any, index: number) => (
                <li key={movie.$id}>
                  <p>{index + 1}</p>
                  <img src={movie.poster_url} alt={movie.searchTerm} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="all-movies">
          <h2 className="mt-10">All Movies</h2>

          {loading ? (
            <Spinner />
          ) : error ? (
            <p className="text-white text-2xl font-bold">Error: {error}</p>
          ) : (
            <ul>
              {movies.map((movie) => (
                <li key={movie.id}>
                  <MovieCard movie={movie} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
