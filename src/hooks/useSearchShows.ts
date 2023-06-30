import { ChangeEvent, useCallback, useState } from "react";
import { Show } from "../types";

export const useSearchShows = (data: Array<Show>) => {
  const [value, setValue] = useState("");

  const onSearchChange = useCallback(
    ({ target }: ChangeEvent<HTMLInputElement>) => {
      setValue(target.value);
    },
    []
  );

  const shows = data.filter(
    (s) => s.name.toLowerCase().search(value.toLowerCase()) !== -1
  );

  return { shows, onSearchChange, value };
};
