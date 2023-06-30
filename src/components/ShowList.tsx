import React from "react";
import shows from "../assets/shows.json";
import ShowItem from "./ShowItem";

shows.sort((a, b) => (a.name > b.name ? 1 : -1));

export default function ShowList() {
  return (
    <ul className="showList">
      {shows.map((show) => (
        <ShowItem key={show.id} show={show} />
      ))}
    </ul>
  );
}
