export default function MoviList({
  movies = [],
  isLoading = false,
  fetchError = "",
}) {
  if (fetchError) return <ErrorMessage message={fetchError} />;
  if (isLoading) return <Loader />;
  if (movies.length === 0) return <EmptyState />;

  return (
    <ul className="list">
      {movies.map((movie) => (
        <MovieItem key={movie.imdbID} movie={movie} />
      ))}
    </ul>
  );
}

function MovieItem({ movie }) {
  return (
    <li>
      <img src={movie.Poster} alt={movie.Title} />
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
