import { useState } from "react";
import { AnimatePresence, useScroll } from "motion/react";
import { useQuery } from "@tanstack/react-query";
import { MainBanner, MainTitle, MainOverview, MovieBox, Loader, Row, RowVariants, Slider, Wrapper, SliderTitle, SliderLeftMover, SliderRightMover, MovieInfo, ModalPopup, Overlay, ModalCover, ModalTitle, ModalOverview } from "../Styles/CommonStyle";
import { makeImagePath } from "../utils";
import { useMatch, useNavigate } from "react-router-dom";
import { IGetMoviesResult, IMovie, getPopularMovies, getNowMovies, getTopRatedMovies, getUpcomingMovies } from "../Api/movie";

const offset = 6;

function Home() {
	const { data: now, isLoading: isNowLoading } = useQuery<IGetMoviesResult>(
		{ queryKey: ["movies", "now"], queryFn: () => getNowMovies() }
	);
	const { data: popular, isLoading: isPopularLoading } = useQuery<IGetMoviesResult>(
		{ queryKey: ["movies", "popular"], queryFn: () => getPopularMovies() }
	);
	const { data: topRated, isLoading: isTopRatedLoading } = useQuery<IGetMoviesResult>(
		{ queryKey: ["movies", "topRated"], queryFn: () => getTopRatedMovies() }
	);
	const { data: upcoming, isLoading: isUpcomingLoading } = useQuery<IGetMoviesResult>(
		{ queryKey: ["movies", "upcoming"], queryFn: () => getUpcomingMovies() }
	);
	const isLoading = isNowLoading || isPopularLoading || isTopRatedLoading || isUpcomingLoading;
	
	var temp: IMovie[] = []
	if (now && popular && topRated && upcoming) {
		temp = [...now.results, ...popular.results, ...topRated.results, ...upcoming.results];
		// console.log("temp", temp.length);
	}

	// now playing
	const [nowIndex, setNowIndex] = useState(0);
	const [nowLeaving, setNowLeaving] = useState(false);
	const [nowMoveBack, setNowMoveBack] = useState(false);
	
	const nowToggleClear = () => {
		setNowLeaving(false);
	}
	const increaseNowIndex = () => {
		if (now) {
			if (nowLeaving) return;

			setNowLeaving(true);
			setNowMoveBack(false);
			const totalMovies = now.results.length - 1;
			const maxIndex = Math.ceil(totalMovies / offset) - 1;
			setNowIndex((prev) => (prev === maxIndex ? 0 : prev + 1));
		}
	}
	const decreaseNowIndex = () => {
		if (now) {
			if (nowLeaving) return;

			setNowLeaving(true);
			setNowMoveBack(true);
			const totalMovies = now.results.length - 1;
			const maxIndex = Math.ceil(totalMovies / offset) - 1;
			setNowIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
		}
	}

	// popular
	const [popularIndex, setPopularIndex] = useState(0);
	const [popularLeaving, setPopularLeaving] = useState(false);
	const [popularMoveBack, setPopularMoveBack] = useState(false);
	
	const popularToggleClear = () => {
		setPopularLeaving(false);
	}
	const increasePopularIndex = () => {
		if (popular) {
			if (popularLeaving) return;

			setPopularLeaving(true);
			setPopularMoveBack(false);
			const totalMovies = popular.results.length - 1;
			const maxIndex = Math.ceil(totalMovies / offset) -1;
			setPopularIndex((prev) => (prev === maxIndex ? 0 : prev + 1));
		}
	}
	const decreasePopularIndex = () => {
		if (popular) {
			if (popularLeaving) return;

			setPopularLeaving(true);
			setPopularMoveBack(true);
			const totalMovies = popular.results.length - 1;
			const maxIndex = Math.ceil(totalMovies / offset) - 1;
			setPopularIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
		}
	}

	// top rated
	const [topRatedIndex, setTopRatedIndex] = useState(0);
	const [topRatedLeaving, setTopRatedLeaving] = useState(false);
	const [topRatedMoveBack, setTopRatedMoveBack] = useState(false);
	
	const topRatedToggleClear = () => {
		setTopRatedLeaving(false);
	}
	const increaseTopRatedIndex = () => {
		if (topRated) {
			if (topRatedLeaving) return;

			setTopRatedLeaving(true);
			setTopRatedMoveBack(false);
			const totalMovies = topRated.results.length - 1;
			const maxIndex = Math.ceil(totalMovies / offset) -1;
			setTopRatedIndex((prev) => (prev === maxIndex ? 0 : prev + 1));
		}
	}
	const decreaseTopRatedIndex = () => {
		if (topRated) {
			if (topRatedLeaving) return;

			setTopRatedLeaving(true);
			setTopRatedMoveBack(true);
			const totalMovies = topRated.results.length - 1;
			const maxIndex = Math.ceil(totalMovies / offset) - 1;
			setTopRatedIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
		}
	}

	// upcoming 
	const [upcomingIndex, setUpcomingIndex] = useState(0);
	const [upcomingLeaving, setUpcomingLeaving] = useState(false);
	const [upcomingMoveBack, setUpcomingMoveBack] = useState(false);
	
	const upcomingToggleClear = () => {
		setUpcomingLeaving(false);
	}
	const increaseUpcomingIndex = () => {
		if (upcoming) {
			if (upcomingLeaving) return;

			setUpcomingLeaving(true);
			setUpcomingMoveBack(false);
			const totalMovies = upcoming.results.length - 1;
			const maxIndex = Math.ceil(totalMovies / offset) -1;
			setUpcomingIndex((prev) => (prev === maxIndex ? 0 : prev + 1));
		}
	}
	const decreaseUpcomingIndex = () => {
		if (upcoming) {
			if (upcomingLeaving) return;

			setUpcomingLeaving(true);
			setUpcomingMoveBack(true);
			const totalMovies = upcoming.results.length - 1;
			const maxIndex = Math.ceil(totalMovies / offset) - 1;
			setUpcomingIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
		}
	}

	// modal popup
	const navigate = useNavigate();
	const matchMovie = useMatch("/movies/:movieId");
	// console.log(matchMovie);
	const onOverlayClicked = () => {
		navigate("/");
	}
	const onBoxClicked = (movieId: number) => {
		navigate(`/movies/${movieId}`);
	}
	const { scrollY } = useScroll();
	const clickedMovieId = matchMovie?.params.movieId ?? "0"
	const clickedMovie = clickedMovieId !== "0"
		?	temp.find((movie) => movie.id === +clickedMovieId)
		: null;

	return (
		<Wrapper>
			{isLoading ? (
				<Loader>Loading...</Loader>
			) : (
				<>
					<MainBanner
						$bgPhoto={makeImagePath(now?.results[0].backdrop_path || "")}
					>
						<MainTitle>{now?.results[0].title}</MainTitle>
						<MainOverview>{now?.results[0].overview}</MainOverview>
					</MainBanner>

					<AnimatePresence>
            {matchMovie ? (
							<>
								<Overlay
									onClick={onOverlayClicked}
									exit={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									/>
								<ModalPopup
									style={{ top: scrollY.get() + 100 }}
									layoutId={matchMovie.params.movieId}
								>
									{clickedMovie && (
										<>
											<ModalCover
												style={{
													backgroundImage: `linear-gradient(to top, black, transparent), url(${makeImagePath(
														clickedMovie.backdrop_path,
														"w500"
													)})`,
												}}
											/>
											<ModalTitle>{clickedMovie.title}</ModalTitle>
											<ModalOverview>{clickedMovie.overview}</ModalOverview>
										</>
									)}
								</ModalPopup>
							</>
            ) : null}
          </AnimatePresence>

					<SliderTitle>Now Playing</SliderTitle>
					<Slider>
						<SliderLeftMover
							onClick={decreaseNowIndex}
						>
							&larr;
						</SliderLeftMover>
						<AnimatePresence initial={false} onExitComplete={nowToggleClear} custom={nowMoveBack}>
							<Row
								variants={RowVariants}
								initial="hidden"
								animate="visible"
								exit="exit"
								custom={nowMoveBack}
								transition={{ type: "tween", duration: 1 }}
								key={nowIndex}
							>
								{now?.results
									.slice(1)
									.slice(offset * nowIndex, offset * nowIndex + offset)
									.map((movie) => (
										<MovieBox
											key={movie.id}
											layoutId={movie.id + ""}
											onClick={() => onBoxClicked(movie.id)}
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
							onClick={increaseNowIndex}
						>
							&rarr;
						</SliderRightMover>
					</Slider>

					<SliderTitle>Popular</SliderTitle>
					<Slider>
						<SliderLeftMover
							onClick={decreasePopularIndex}
						>
							&larr;
						</SliderLeftMover>
						<AnimatePresence initial={false} onExitComplete={popularToggleClear} custom={popularMoveBack}>
							<Row
								variants={RowVariants}
								initial="hidden"
								animate="visible"
								exit="exit"
								custom={popularMoveBack}
								transition={{ type: "tween", duration: 1 }}
								key={popularIndex}
							>
								{popular?.results
									.slice(offset * popularIndex, offset * popularIndex + offset)
									.map((movie) => (
										<MovieBox
											key={movie.id}
											layoutId={movie.id + ""}
											onClick={() => onBoxClicked(movie.id)}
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
							onClick={increasePopularIndex}
						>
							&rarr;
						</SliderRightMover>
					</Slider>

					<SliderTitle>Top Rated</SliderTitle>
					<Slider>
						<SliderLeftMover
							onClick={decreaseTopRatedIndex}
						>
							&larr;
						</SliderLeftMover>
						<AnimatePresence initial={false} onExitComplete={topRatedToggleClear} custom={topRatedMoveBack}>
							<Row
								variants={RowVariants}
								initial="hidden"
								animate="visible"
								exit="exit"
								custom={topRatedMoveBack}
								transition={{ type: "tween", duration: 1 }}
								key={topRatedIndex}
							>
								{topRated?.results
									.slice(offset * topRatedIndex, offset * topRatedIndex + offset)
									.map((movie) => (
										<MovieBox
											key={movie.id}
											layoutId={movie.id + ""}
											onClick={() => onBoxClicked(movie.id)}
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
							onClick={increaseTopRatedIndex}
						>
							&rarr;
						</SliderRightMover>
					</Slider>

					<SliderTitle>Upcoming</SliderTitle>
					<Slider>
						<SliderLeftMover
							onClick={decreaseUpcomingIndex}
						>
							&larr;
						</SliderLeftMover>
						<AnimatePresence initial={false} onExitComplete={upcomingToggleClear} custom={upcomingMoveBack}>
							<Row
								variants={RowVariants}
								initial="hidden"
								animate="visible"
								exit="exit"
								custom={upcomingMoveBack}
								transition={{ type: "tween", duration: 1 }}
								key={upcomingIndex}
							>
								{upcoming?.results
									.slice(offset * upcomingIndex, offset * upcomingIndex + offset)
									.map((movie) => (
										<MovieBox 
											key={movie.id}
											layoutId={movie.id + ""}
											onClick={() => onBoxClicked(movie.id)}
											variants={{
												normal: { scale: 1 },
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
							onClick={increaseUpcomingIndex}
						>
							&rarr;
						</SliderRightMover>
					</Slider>
				</>
			)}
		</Wrapper>
	);
}

export default Home;