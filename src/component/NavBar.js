export default function NavBar() {
  return (
    <nav className="nav-bar">
      <div className="logo">
        <span role="img">🍿</span>
        <h1>usePopcorn</h1>
      </div>
      <input className="search" type="text" placeholder="search" id="search" />
      <p className="num-results">
        Found <strong>XX</strong> results
      </p>
    </nav>
  );
}
