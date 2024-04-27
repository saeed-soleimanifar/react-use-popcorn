import { useEffect, useState } from "react";
import StarRating from "./StarRating";

const APIKey = "abb9e141";

export default function MoviDetails({
  selectedId,
  onCloseMovi,
  onAddToWatchList,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState("");
  const [movi, setMovi] = useState({});
  const [userRating, setUserRating] = useState(0);

  const base64Placeholder =
    "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"; // (A transparent 1x1 pixel)

  // Destructure the API data
  const {
    Title: title,
    Year: year,
    Poster: poster,
    Runtime: runtime,
    imdbRating,
    Plot: plot,
    Released: released,
    Actors: actors,
    Director: director,
    Genre: genre,
  } = movi;

  useEffect(
    function () {
      if (!selectedId) return;

      const controller = new AbortController();

      async function fetchMovie() {
        try {
          setIsLoading(true);
          setFetchError("");
          const res = await fetch(
            `http://www.omdbapi.com/?i=${selectedId}&apikey=${APIKey}`,
            { signal: controller.signal },
          );

          if (!res.ok) throw new Error("Could not fetch movie details");

          const data = await res.json();
          setMovi(data);
        } catch (err) {
          if (err.name !== "AbortError") {
            setFetchError(err.message);
          }
        } finally {
          setIsLoading(false);
        }
      }

      fetchMovie();

      return function () {
        controller.abort();
      };
    },
    [selectedId],
  );

  if (isLoading) return <p className="loader">Loading...</p>;
  if (fetchError) return <p className="error">{fetchError}</p>;

  return (
    <div className="details">
      <header>
        <button className="btn-back" onClick={onCloseMovi}>
          &larr;
        </button>
        <img
          src={poster === "N/A" ? base64Placeholder : poster}
          alt={title}
          style={{ backgroundColor: "#2b3035" }}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = base64Placeholder;
          }}
        />
        <div className="details-overview">
          <h2>
            {title} - {year}
          </h2>
          <p>
            {released} &bull; {runtime}
          </p>
          <p>{genre}</p>
          <p>
            <span>⭐️</span> {imdbRating} IMDB rating
          </p>
        </div>
      </header>

      <section>
        <div
          className="rating"
          style={{ paddingLeft: "30px", marginBottom: "20px" }}
        >
          <StarRating maxRating={10} size={24} onSetRating={setUserRating} />
        </div>
        {userRating > 0 && (
          <div className="rating">
            <button
              className="btn-add"
              onClick={() => {
                const newWatchedMovie = {
                  imdbID: selectedId,
                  title, // Uses the local variable 'title' (lowercase)
                  year, // Uses the local variable 'year'
                  poster,
                  imdbRating: Number(imdbRating),
                  runtime: Number(runtime.split(" ").at(0)),
                  userRating, // Clean "120 min" to 120
                };

                onAddToWatchList(newWatchedMovie);
              }}
            >
              Add this movie to watch list
            </button>
          </div>
        )}
        <p>
          <em>{plot}</em>
        </p>
        <p>
          <b>Starring:</b> {actors}
        </p>
        <p>
          <b>Directed by:</b> {director}
        </p>
      </section>
    </div>
  );
}
