export default function MoviList({
  movies = [],
  isLoading = false,
  fetchError = "",
  onMoviSelect,
}) {
  if (fetchError) return <ErrorMessage message={fetchError} />;
  if (isLoading) return <Loader />;
  if (movies.length === 0) return <EmptyState />;

  return (
    <ul className="list">
      {movies.map((movie) => (
        <MovieItem
          key={movie.imdbID}
          movie={movie}
          onMoviSelect={onMoviSelect}
        />
      ))}
    </ul>
  );
}

function MovieItem({ movie, onMoviSelect }) {
  const brokenImagePlaceholder =
    "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  const posterSrc =
    movie.Poster === "N/A" ? brokenImagePlaceholder : movie.Poster;

  return (
    <li
      style={{ cursor: "pointer" }}
      onClick={() => onMoviSelect(movie?.imdbID)}
    >
      <img
        src={posterSrc}
        alt={movie.Title}
        onError={(e) => {
          // IMPORTANT: This line stops the infinite loop.
          // It tells the browser: "I've handled the error, now stop listening."
          e.target.onerror = null;
          e.target.src = brokenImagePlaceholder;
        }}
      />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>🗓️</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </li>
  );
}

function Loader() {
  return <p className="loader">Loading...</p>;
}

function ErrorMessage({ message }) {
  return (
    <p className="error">
      <span>⚠️</span> {message}
    </p>
  );
}

function EmptyState() {
  return <p className="error">No movies found.</p>;
}
