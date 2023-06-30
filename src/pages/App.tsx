import React, { useState } from "react";
import ShowList from "../components/ShowList";
import shows from "../assets/shows.json";

import "../styles/index.css";

shows.sort((a, b) => (a.name > b.name ? 1 : -1));

function Home() {
  const [input, setInput] = useState("");

  const onSearchChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    setInput(e.target.value);
  };

  const data = shows.filter(
    (s) => s.name.toLowerCase().search(input.toLowerCase()) !== -1
  );

  return (
    <div className="page">
      <div className="header">
        <h1>TV Shows</h1>
      </div>
      <input
        className="searchInput"
        placeholder="Search for shows..."
        value={input}
        onChange={onSearchChange}
      />
      <ShowList shows={data} />
    </div>
  );
}

export default Home;
