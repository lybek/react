import React from "react";
import { Show } from "../types";
import ShowItem from "./ShowItem";

interface Props {
  shows: Array<Show>;
}

export default function ShowList({ shows }: Props) {
  return (
    <ul className="showList">
      {shows.map((show) => (
        <ShowItem key={show.id} show={show} />
      ))}
    </ul>
  );
}
