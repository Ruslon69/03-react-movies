import { useRef, useState } from "react";
import { Toaster, toast } from "sonner";
import { SearchBar } from "@/components/SearchBar/SearchBar";
import { MovieGrid } from "@/components/MovieGrid/MovieGrid";
import { MovieModal } from "@/components/MovieModal/MovieModal";
import { Loader } from "@/components/Loader/Loader";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { fetchMovies } from "@/services/movieService";
import type { Movie } from "@/types/movie";
import styles from "./App.module.css";
export function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const requestId = useRef(0);
  async function searchMovies(query: string) {
    const currentRequest = ++requestId.current;
    setMovies([]);
    setIsError(false);
    setIsLoading(true);
    try {
      const results = await fetchMovies(query);
      if (currentRequest !== requestId.current) return;
      setMovies(results);
      if (results.length === 0)
        toast.error("No movies found for your request.");
    } catch {
      if (currentRequest === requestId.current) setIsError(true);
    } finally {
      if (currentRequest === requestId.current) setIsLoading(false);
    }
  }
  function selectMovie(movie: Movie) {
    setSelectedMovie(movie);
  }
  function closeModal() {
    setSelectedMovie(null);
  }
  return (
    <div className={styles.app}>
      <SearchBar onSubmit={searchMovies} />
      <main className={styles.container}>
        {isLoading ? (
          <Loader />
        ) : isError ? (
          <ErrorMessage />
        ) : movies.length > 0 ? (
          <MovieGrid movies={movies} onSelect={selectMovie} />
        ) : null}
      </main>
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={closeModal} />
      )}
      <Toaster />
    </div>
  );
}
