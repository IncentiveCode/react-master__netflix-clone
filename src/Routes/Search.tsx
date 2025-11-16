import { useState } from "react";
import { AnimatePresence, useScroll } from "motion/react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "react-router-dom";
import { MainBanner, MainTitle, MainOverview, MovieBox, Loader, Row, RowVariants, Slider, Wrapper, SliderTitle, SliderLeftMover, SliderRightMover, MovieInfo, ModalPopup, Overlay, ModalCover, ModalTitle, ModalOverview } from "../Styles/CommonStyle";
import { makeImagePath } from "../utils";
import { useMatch, useNavigate } from "react-router-dom";
import { IGetMoviesResult, IMovie, getPopularMovies, getNowMovies, getTopRatedMovies, getUpcomingMovies, searchMovies } from "../Api/movie";
import { IGetShowResult, searchShows } from "../Api/tv";

const offset = 6;

function Search() {
	const location = useLocation();
	const keyword = new URLSearchParams(location.search).get("keyword") ?? "";

	const { data: movies, isLoading: isMovieLoading } = useQuery<IGetMoviesResult>(
		{ queryKey: ["movies", "search"], queryFn: () => searchMovies(keyword) }
	);
	const { data: shows, isLoading: isShowLoading } = useQuery<IGetShowResult>(
		{ queryKey: ["tv shows", "search"], queryFn: () => searchShows(keyword) }
	);
	const isLoading = isMovieLoading || isShowLoading;


	// movies
	const [moviesIndex, setMoviesIndex] = useState(0);
	const [moviesLeaving, setMoviesLeaving] = useState(false);
	const [moviesMoveBack, setMoviesMoveBack] = useState(false);
	
	const moviesToggleClear = () => {
		setMoviesLeaving(false);
	}
	const increaseMoviesIndex = () => {
		if (movies) {
			if (moviesLeaving) return;

			setMoviesLeaving(true);
			setMoviesMoveBack(false);
			const totalMovies = movies.results.length - 1;
			const maxIndex = Math.ceil(totalMovies / offset) - 1;
			setMoviesIndex((prev) => (prev === maxIndex ? 0 : prev + 1));
		}
	}
	const decreaseMoviesIndex = () => {
		if (movies) {
			if (moviesLeaving) return;

			setMoviesLeaving(true);
			setMoviesMoveBack(true);
			const totalMovies = movies.results.length - 1;
			const maxIndex = Math.ceil(totalMovies / offset) - 1;
			setMoviesIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
		}
	}

	// tv shows
	const [showsIndex, setShowsIndex] = useState(0);
	const [showsLeaving, setShowsLeaving] = useState(false);
	const [showsMoveBack, setShowsMoveBack] = useState(false);
	
	const showsToggleClear = () => {
		setShowsLeaving(false);
	}
	const increaseShowsIndex = () => {
		if (shows) {
			if (showsLeaving) return;

			setShowsLeaving(true);
			setShowsMoveBack(false);
			const totalMovies = shows.results.length - 1;
			const maxIndex = Math.ceil(totalMovies / offset) - 1;
			setShowsIndex((prev) => (prev === maxIndex ? 0 : prev + 1));
		}
	}
	const decreaseShowsIndex = () => {
		if (shows) {
			if (showsLeaving) return;

			setShowsLeaving(true);
			setShowsMoveBack(true);
			const totalMovies = shows.results.length - 1;
			const maxIndex = Math.ceil(totalMovies / offset) - 1;
			setShowsIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
		}
	}

	
	return (
		<Wrapper>
			{isLoading ? (
				<Loader>Loading...</Loader>
			) : (
				<>
					<MainTitle style={{ padding: "80px 60px 30px 60px" }}>{keyword}</MainTitle>

					<SliderTitle>Movies</SliderTitle>
					<Slider>
						<SliderLeftMover
							onClick={decreaseMoviesIndex}
						>
							&larr;
						</SliderLeftMover>
						<AnimatePresence initial={false} onExitComplete={moviesToggleClear} custom={moviesMoveBack}>
							<Row
								variants={RowVariants}
								initial="hidden"
								animate="visible"
								exit="exit"
								custom={moviesMoveBack}
								transition={{ type: "tween", duration: 1 }}
								key={moviesIndex}
							>
								{movies?.results
									.slice(offset * moviesIndex, offset * moviesIndex + offset)
									.map((movie) => (
										<MovieBox
											key={movie.id}
											layoutId={movie.id + ""}
											variants={{
												normal: { scale: 1},
												hover: { scale: 1.3, y: -80, transition: { delay: 0.5, duration: 0.1, type: "tween" } },
											}}
											initial="normal"
											whileHover="hover"
											transition={{ type: "tween" }}
											$bgPhoto={makeImagePath(movie.backdrop_path, "w500")}
										>
											<MovieInfo variants={{
												hover: { opacity: 1, transition: { delay: 0.5, duration: 0.1, type: "tween" } }
											}}>
                        <h4>{movie.title}</h4>
                      </MovieInfo>
										</MovieBox>
									))
								}
							</Row>
						</AnimatePresence>
						<SliderRightMover
							onClick={increaseMoviesIndex}
						>
							&rarr;
						</SliderRightMover>
					</Slider>

					<SliderTitle>TV Shows</SliderTitle>
					<Slider>
						<SliderLeftMover
							onClick={decreaseShowsIndex}
						>
							&larr;
						</SliderLeftMover>
						<AnimatePresence initial={false} onExitComplete={showsToggleClear} custom={showsMoveBack}>
							<Row
								variants={RowVariants}
								initial="hidden"
								animate="visible"
								exit="exit"
								custom={showsMoveBack}
								transition={{ type: "tween", duration: 1 }}
								key={showsIndex}
							>
								{shows?.results
									.slice(1)
									.slice(offset * showsIndex, offset * showsIndex + offset)
									.map((movie) => (
										<MovieBox
											key={movie.id}
											layoutId={movie.id + ""}
											variants={{
												normal: { scale: 1},
												hover: { scale: 1.3, y: -80, transition: { delay: 0.5, duration: 0.1, type: "tween" } },
											}}
											initial="normal"
											whileHover="hover"
											transition={{ type: "tween" }}
											$bgPhoto={makeImagePath(movie.backdrop_path, "w500")}
										>
											<MovieInfo variants={{
												hover: { opacity: 1, transition: { delay: 0.5, duration: 0.1, type: "tween" } }
											}}>
                        <h4>{movie.name}</h4>
                      </MovieInfo>
										</MovieBox>
									))
								}
							</Row>
						</AnimatePresence>
						<SliderRightMover
							onClick={increaseShowsIndex}
						>
							&rarr;
						</SliderRightMover>
					</Slider>
				</>
			)}
		</Wrapper>
	);
}

export default Search;