import React, { useState } from "react";
import { getStarsRating } from "../utils";
import { Show } from "../types";

interface Props {
  show: Show;
}

export default function ShowItem({ show }: Props) {
  const { id, images, name, year, voteAverage, overview } = show;

  const [isExpanded, setIsExpanded] = useState(false);

  const toggle = () => {
    setIsExpanded((prevState) => !prevState);
  };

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
        <p className="showOverview">
          <button className="linkButton" onClick={toggle}>
            {`[${isExpanded ? "-" : "+"}]`}
          </button>
          <span>{` ${
            isExpanded
              ? overview
              : `${overview.split(" ").splice(0, 8).join(" ")}...`
          }`}</span>
        </p>
      </div>
    </li>
  );
}
