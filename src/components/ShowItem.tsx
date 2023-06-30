import React from "react";
import { getStarsRating } from "../utils";
import { Show } from "../types";

interface Props {
  show: Show;
}

export default function ShowItem({ show }: Props) {
  const { id, images, name, year, voteAverage } = show;

  return (
    <li key={id} className="showItem">
      <img
        src={images.default}
        width={114}
        height={171}
        alt={`Poster for ${name}`}
      />
      <div className="showInfo">
        <h2>{name}</h2>
        <h3>{year}</h3>
        <span>{getStarsRating(voteAverage)}</span>
      </div>
    </li>
  );
}
