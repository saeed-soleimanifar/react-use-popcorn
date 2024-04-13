import { useState } from "react";
import NavBar from "./NavBar";
import BoxContainer from "./BoxContainer";
import MoviList from "./MoviList";
import WatchedSummery from "./WatchedSummery";
import ToWatchMoviList from "./ToWatchMoviList";

export default function App() {
  return (
    <>
      <NavBar />
      <main className="main">
        <BoxContainer>
          <MoviList />
        </BoxContainer>

        <BoxContainer>
          <WatchedSummery />
          <ToWatchMoviList />
        </BoxContainer>
      </main>
    </>
  );
}
