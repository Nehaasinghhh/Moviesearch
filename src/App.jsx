import { useEffect, useState } from "react";
import Error from "./Component/Error";
import Loaderlist from "./Component/Loaderlist";
import Movielist from "./Component/Movielist";
import Pagination from "./Component/Pagination";
import { fetchMovies } from "./MovieApi/Fetchmovie";
import Searchbar from "./Component/Searchbar";
import MovieDetails from "./Component/MovieDetails";

function App() {
  const [search, setSearch] = useState("hacker");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    const getMovies = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await fetchMovies(search, page);
        setMovies(data.results || []);
      } catch (err) {
        setError("Failed to fetch movies");
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };

    getMovies();
  }, [search, page]);

  return (
    <div className="min-h-screen bg-purple-200">
      <h1 className="text-center text-4xl font-bold pt-5">
        Movie Search App 
      </h1>

      <Searchbar
        onSearch={(value) => {
          setSearch(value);
          setPage(1);
        }}
      />

      {loading && <Loaderlist />}
      {error && <Error message={error} />}

      {!loading && !error && (
        <Movielist movies={movies} onSelect={setSelectedMovie} />
      )}

      <Pagination page={page} setPage={setPage} />

      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}

export default App;