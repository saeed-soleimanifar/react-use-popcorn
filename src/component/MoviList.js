export default function MoviList({ movies }) {
  return (
    <ul className="list">
      {movies?.map((movi) => (
        <li>{movi.imdbID}</li>
      ))}

      {/* {movies?.map((movie) => (
        <li key={movie.id}>
          <img src={movie.poster} alt={movie.title} />
          <h3>{movie.title}</h3>
          <div>
            <p>
              <span>🗓️</span>
              <span>{movie.year}</span>
            </p>
          </div>
        </li>
      ))} */}

      {/*  
      <li key="static-1">
        <img
          src="https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg"
          alt="Movi Title"
        />
        <h3>Movi Title</h3>
        <div>
          <p>
            <span>🗓️</span>
            <span>2020</span>
          </p>
        </div>
      </li>

      <li key="static-2">
        <img
          src="https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg"
          alt="Movi Title"
        />
        <h3>Movi Title</h3>
        <div>
          <p>
            <span>🗓️</span>
            <span>2020</span>
          </p>
        </div>
      </li> */}
    </ul>
  );
}
