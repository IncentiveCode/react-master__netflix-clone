import { API_KEY } from "./common";

const BASE_PATH = "https://api.themoviedb.org/3/tv";

export async function getAiringToday() {
  return fetch(`${BASE_PATH}/airing_today?api_key=${API_KEY}`).then(
    (res) => res.json()
  );
}

export async function getOnTheAir() {
	return fetch(`${BASE_PATH}/on_the_air?api_key=${API_KEY}`).then(
		(res) => res.json()
	);
}

export async function getPopular() {
	return fetch(`${BASE_PATH}/popular?api_key=${API_KEY}`).then(
		(res) => res.json()
	);
}

export async function getTopRated() {
	return fetch(`${BASE_PATH}/top_rated?api_key=${API_KEY}`).then(
		(res) => res.json()
	);
}

export async function searchShows(keyword: string) {
	return fetch(`https://api.themoviedb.org/3/search/tv?query=${keyword}&api_key=${API_KEY}`).then(
		(res) => res.json()
	);
}



export interface IShow {
  id: number;
  backdrop_path: string;
  poster_path: string;
  name: string;
  overview: string;
}

export interface IGetShowResult {
  page: number;
  results: IShow[];
  total_pages: number;
  total_results: number;
}