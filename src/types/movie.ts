export interface Show {
  id: number;
  name: string;

  image: {
    medium: string;
    original: string;
  } | null;

  rating: {
    average: number | null;
  };

  genres: string[];

  summary: string;

  language: string;

  status: string;

  premiered: string;

  runtime: number | null;

  officialSite: string | null;
}

export interface SearchResult {
  score: number;
  show: Show;
}