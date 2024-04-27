import { useEffect, useState } from "react";
import NavBar from "./NavBar";
import BoxContainer from "./BoxContainer";
import MoviList from "./MoviList";
import WatchedSummery from "./WatchedSummery";
import ToWatchMovieList from "./ToWatchMoviList";
import MoviDetails from "./MoviDetails";

const APIKey = "abb9e141";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [watchedMovies, setWatchedMovies] = useState([]);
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

  function handleAddToWatchList(movi) {
    setWatchedMovies([...watchedMovies, movi]);
    handleCloseMovi();
  }
  function handleDeleteWatched(id) {
    setWatchedMovies((WatchedSummery) =>
      WatchedSummery.filter((movie) => movie.imdbID !== id),
    );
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
          if (err.name !== "AbortError") {
            setFetchError(err.message);
          }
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
              onAddToWatchList={handleAddToWatchList}
            />
          )}
          {!selectedId && <WatchedSummery movies={watchedMovies} />}
          {!selectedId && (
            <ToWatchMovieList
              movies={watchedMovies}
              onDeleteWatched={handleDeleteWatched}
            />
          )}
        </BoxContainer>
      </main>
    </>
  );
}
