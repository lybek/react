import React, { useState } from "react";
import { getClassFromTheme, getStarsRating } from "../utils";
import { Show } from "../types";
import { useTheme } from "../hooks/useTheme";

interface Props {
  show: Show;
}

export default function ShowItem({ show }: Props) {
  const { id, images, name, year, voteAverage, overview } = show;

  const { isDark } = useTheme();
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
        <p className={getClassFromTheme("showOverview", isDark)}>
          <button
            className={getClassFromTheme("linkButton", isDark)}
            onClick={toggle}
          >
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
