import { API_KEY } from "./common";

const BASE_PATH = "https://api.themoviedb.org/3/movie";

export async function getNowMovies() {
  return fetch(`${BASE_PATH}/now_playing?api_key=${API_KEY}`).then(
    (res) => res.json()
  );
}

export async function getPopularMovies() {
	return fetch(`${BASE_PATH}/popular?api_key=${API_KEY}`).then(
		(res) => res.json()
	);
}

export async function getTopRatedMovies() {
	return fetch(`${BASE_PATH}/top_rated?api_key=${API_KEY}`).then(
		(res) => res.json()
	);
}

export async function getUpcomingMovies() {
	return fetch(`${BASE_PATH}/upcoming?api_key=${API_KEY}`).then(
		(res) => res.json()
	);
}

export async function searchMovies(keyword: string) {
	return fetch(`https://api.themoviedb.org/3/search/movie?query=${keyword}&api_key=${API_KEY}`).then(
		(res) => res.json()
	);
}


export interface IMovie {
  id: number;
  backdrop_path: string;
  poster_path: string;
  title: string;
  overview: string;
}

export interface IGetMoviesResult {
  dates: {
    maximum: string;
    minimum: string;
  };
  page: number;
  results: IMovie[];
  total_pages: number;
  total_results: number;
}