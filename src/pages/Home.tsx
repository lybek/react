import React, { useState } from "react";
import Helmet from "react-helmet";
import ShowList from "../components/ShowList";
import shows from "../assets/shows.json";

import { getClassFromTheme } from "../utils";
import ThemeButton from "../components/ThemeButton";
import { useTheme } from "../hooks";

import "../styles/index.css";

shows.sort((a, b) => (a.name > b.name ? 1 : -1));

function Home() {
  const { isDark } = useTheme();

  const [input, setInput] = useState("");

  const onSearchChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    setInput(e.target.value);
  };

  const data = shows.filter(
    (s) => s.name.toLowerCase().search(input.toLowerCase()) !== -1
  );

  return (
    <>
      <Helmet
        bodyAttributes={{
          class: getClassFromTheme("root", isDark),
        }}
      />
      <div className="page">
        <div className="header">
          <h1>TV Shows</h1>
          <ThemeButton />
        </div>
        <input
          className={getClassFromTheme("searchInput", isDark)}
          placeholder="Search for shows..."
          value={input}
          onChange={onSearchChange}
        />
        <ShowList shows={data} />
      </div>
    </>
  );
}

export default Home;
