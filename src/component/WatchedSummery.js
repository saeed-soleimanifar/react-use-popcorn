export default function WatchedSummery({ movies = [] }) {
  // 1. Calculate the count once
  const count = movies?.length ?? 0;

  // 2. Sum everything in a single loop
  const totals = movies.reduce(
    (acc, movie) => {
      acc.imdb += movie.imdbRating ?? 0;
      acc.user += movie.userRating ?? 0;
      acc.runtime += movie.runtime ?? 0;
      return acc;
    },
    { imdb: 0, user: 0, runtime: 0 }, // Initial object
  );

  // 3. Perform division with a single check
  const avgImdbRating = count > 0 ? totals.imdb / count : 0;
  const avgUserRating = count > 0 ? totals.user / count : 0;
  const avgRuntime = count > 0 ? totals.runtime / count : 0;
  return (
    <div className="summary">
      <h2>Movis you watched</h2>
      <div>
        <p>
          <span>#️⃣</span>
          <span>{movies?.length || 0} movies</span>
        </p>
        <p>
          <span>⭐️</span>
          <span>{avgImdbRating.toFixed(1)}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{avgUserRating.toFixed(1)}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{avgRuntime.toFixed(0)} min</span>
        </p>
      </div>
    </div>
  );
}
