import { useEffect, useState } from "react";
import NavBar from "./NavBar";
import BoxContainer from "./BoxContainer";
import MoviList from "./MoviList";
import WatchedSummery from "./WatchedSummery";
import ToWatchMoviList from "./ToWatchMoviList";

const tempWatchedData = [
  {
    imdbID: "tt1375666",
    title: "Inception",
    ear: "2010",
    poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
    runtime: 148,
    imdbRating: 8.8,
    userRating: 10,
  },
  {
    imdbID: "tt0088763",
    title: "Back to the Future",
    year: "1985",
    poster:
      "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
    runtime: 116,
    imdbRating: 8.5,
    userRating: 9,
  },
];

const APIKey = "abb9e141";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [watchedMovies, setWatchedMovies] = useState(tempWatchedData);

  useEffect(function getDataOfSite() {
    fetch(`http://www.omdbapi.com/?s=boys&apikey=${APIKey}`)
      .then((res) => res.json())
      // .then((data) => console.log(data.Search));
      .then((data) => setMovies(data.Search));
  }, []);

  return (
    <>
      <NavBar />
      <main className="main">
        <BoxContainer>
          <MoviList movies={movies} />
        </BoxContainer>
        <BoxContainer>
          <WatchedSummery movies={movies} />
          <ToWatchMoviList movies={watchedMovies} />
        </BoxContainer>
      </main>
    </>
  );
}
