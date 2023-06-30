import React from "react";
import ShowList from "../components/ShowList";

import "../styles/index.css";

function Home() {
  return (
    <div className="page">
      <div className="header">
        <h1>TV Shows</h1>
      </div>
      <ShowList />
    </div>
  );
}

export default Home;
