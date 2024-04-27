export default function NavBar({
  movies = [],
  searchQuery = "",
  onQueryChange,
}) {
  return (
    <nav className="nav-bar">
      <div className="logo">
        <span role="img">🍿</span>
        <h1>usePopcorn</h1>
      </div>
      <input
        className="search"
        type="text"
        placeholder="search"
        id="search"
        value={searchQuery}
        onChange={(e) => onQueryChange(e.target.value)}
      />
      <p className="num-results">
        Found <strong>{movies?.length || 0}</strong> results
      </p>
    </nav>
  );
}
