import React from "react";
import Helmet from "react-helmet";
import ShowList from "../components/ShowList";

import { getClassFromTheme } from "../utils";
import ThemeButton from "../components/ThemeButton";
import { useTheme } from "../hooks/useTheme";
import { useFetchShows } from "../hooks/useFetchShows";
import { useSearchShows } from "../hooks/useSearchShows";

import "../styles/index.css";

function Home() {
  const { isDark } = useTheme();
  const { shows, isLoading } = useFetchShows("shows");
  const { onSearchChange, value, shows: data } = useSearchShows(shows);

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
          value={value}
          onChange={onSearchChange}
        />
        {isLoading ? <p>Loading...</p> : <ShowList shows={data} />}
      </div>
    </>
  );
}

export default Home;
