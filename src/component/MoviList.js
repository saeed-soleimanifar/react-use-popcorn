export default function MoviList({ movies = [] }) {
  return (
    <ul className="list">
      {movies?.map((movie) => (
        <li key={movie.imdbID}>
          <img src={movie.poster} alt={movie.title} />
          <h3>{movie.title}</h3>
          <div>
            <p>
              <span>🗓️</span>
              <span>{movie.year}</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
