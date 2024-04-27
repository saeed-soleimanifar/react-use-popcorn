export default function ToWatchMovieList({ movies = [], onDeleteWatched }) {
  return (
    <ul className="list">
      {movies?.map((movie) => (
        <MovieItem
          key={movie.imdbID}
          movie={movie}
          onDeleteWatched={onDeleteWatched}
        />
      ))}
    </ul>
  );
}

function MovieItem({ movie, onDeleteWatched }) {
  console.log(movie);
  return (
    <li key={movie?.imdbID}>
      <img src={movie?.poster} alt={`${movie?.title} poster`} />
      <h3>{movie.title}</h3>
      <div>
        <p>
          <span>⭐️</span>
          <span>{movie.imdbRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{movie.userRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{movie.runtime} min</span>
        </p>

        {onDeleteWatched && (
          <button
            className="btn-delete"
            onClick={() => onDeleteWatched(movie.imdbID)}
          >
            X
          </button>
        )}
      </div>
    </li>
  );
}
