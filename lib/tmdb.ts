import { cache } from "react"; 



export type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
};


type MovieListResponse = {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
};



export const requestMovieData = cache(async <T> (path: string): Promise<T | undefined> => { 
  try { 
    const apiKey = process.env.TMDB_API_KEY; 
    if (!apiKey) {
      throw new Error("TMDB_API_KEY is missing from environment variables.");
    }

    const response = await fetch(`https://api.themoviedb.org/3/movie/${path}?api_key=${apiKey}`, { 
      next: { revalidate: 3600 } 
    }); 

    if (!response.ok) {
      throw new Error(`Failed to fetch movie data: ${response.statusText}`);
    }

    const result = await response.json(); 
    return result; 
  } catch (error) { 
    console.error(error); 
    return undefined;
  } 
});



export const getNowPlayingMovies = async (): Promise<Movie[]> => {
  const data = await requestMovieData<MovieListResponse>("now_playing"); 
  return data?.results ?? [];
};
