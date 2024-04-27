import { useEffect, useState } from "react";
import NavBar from "./NavBar";
import BoxContainer from "./BoxContainer";
import MoviList from "./MoviList";
import WatchedSummery from "./WatchedSummery";
import ToWatchMoviList from "./ToWatchMoviList";
import MoviDetails from "./MoviDetails";

const tempWatchedData = [
  {
    imdbID: "tt1375666",
    title: "Inception",
    ear: "2010",
    poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
    runtime: 148,
    imdbRating: 8.8,
    userRating: 10,
  },
  {
    imdbID: "tt0088763",
    title: "Back to the Future",
    year: "1985",
    poster:
      "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
    runtime: 116,
    imdbRating: 8.5,
    userRating: 9,
  },
];

const APIKey = "abb9e141";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [watchedMovies, setWatchedMovies] = useState(tempWatchedData);
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  function handleChangeSearchQuery(query) {
    setSearchQuery(query);
  }

  function handleSelectMovi(id) {
    setSelectedId(id === selectedId ? null : id);
  }

  function handleCloseMovi() {
    setSelectedId(null);
  }

  useEffect(
    function () {
      const controller = new AbortController();
      async function fetchMovies() {
        try {
          setIsLoading(true);
          setFetchError("");
          const res = await fetch(
            `http://www.omdbapi.com/?s=${searchQuery}&apikey=${APIKey}`,
            { signal: controller.signal },
          );
          if (!res.ok)
            throw new Error("some thing went wrong with fetching movies");

          const data = await res.json();

          // Handle OMDb specific errors
          if (data.Response === "False") throw new Error(data.Error);
          const uniqueMovies = Array.from(
            new Map(data.Search.map((movie) => [movie.imdbID, movie])).values(),
          );
          setMovies(uniqueMovies);
        } catch (err) {
          setFetchError(err.message);
        } finally {
          setIsLoading(false);
        }
      }
      if (searchQuery.length < 3) {
        setMovies([]);
        setFetchError("");
        return;
      }
      fetchMovies();
      return function () {
        controller.abort();
      };
    },
    [searchQuery],
  );

  return (
    <>
      <NavBar
        movies={movies}
        searchQuery={searchQuery}
        onQueryChange={handleChangeSearchQuery}
      />
      <main className="main">
        <BoxContainer>
          <MoviList
            movies={movies}
            isLoading={isLoading}
            fetchError={fetchError}
            onMoviSelect={handleSelectMovi}
          />
        </BoxContainer>

        <BoxContainer>
          {selectedId && (
            <MoviDetails
              selectedId={selectedId}
              onCloseMovi={handleCloseMovi}
            />
          )}
          {!selectedId && <WatchedSummery movies={movies} />}
          {!selectedId && <ToWatchMoviList movies={watchedMovies} />}
        </BoxContainer>
      </main>
    </>
  );
}
