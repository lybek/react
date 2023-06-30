export interface Show {
  id: number;
  images: ShowImages;
  name: string;
  overview: string;
  voteAverage: number;
  year: number;
}

export interface ShowImages {
  mobile: string;
  default: string;
}
