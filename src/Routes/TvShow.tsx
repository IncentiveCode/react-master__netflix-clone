import { useState } from "react";
import { AnimatePresence, useScroll } from "motion/react";
import { useQuery } from "@tanstack/react-query";
import { MainBanner, MainTitle, MainOverview, MovieBox, Loader, Row, RowVariants, Slider, Wrapper, SliderTitle, SliderLeftMover, SliderRightMover, MovieInfo, ModalPopup, Overlay, ModalCover, ModalTitle, ModalOverview } from "../Styles/CommonStyle";
import { makeImagePath } from "../utils";
import { useMatch, useNavigate } from "react-router-dom";
import { IGetShowResult, IShow, getAiringToday, getOnTheAir, getPopular, getTopRated } from "../Api/tv";

const offset = 6;

function TvShow() {
	const { data: airing, isLoading: isAiringLoading } = useQuery<IGetShowResult>(
		{ queryKey: ["tv shows", "airing"], queryFn: () => getAiringToday() }
	);
	const { data: onTheAir, isLoading: isOnTheAirLoading } = useQuery<IGetShowResult>(
		{ queryKey: ["tv shows", "on the air"], queryFn: () => getOnTheAir() }
	);
	const { data: popular, isLoading: isPopularLoading } = useQuery<IGetShowResult>(
		{ queryKey: ["tv shows", "popular"], queryFn: () => getPopular() }
	);
	const { data: topRated, isLoading: isTopRatedLoading } = useQuery<IGetShowResult>(
		{ queryKey: ["tv shows", "top rated"], queryFn: () => getTopRated() }
	);
	const isLoading = isAiringLoading || isOnTheAirLoading || isPopularLoading || isTopRatedLoading;
	
	var temp: IShow[] = []
	if (airing && onTheAir && popular && topRated) {
		temp = [...airing.results, ...onTheAir.results, ...popular.results, ...topRated.results];
		// console.log("temp", temp.length);
	}

	// airing
	const [airingIndex, setAiringIndex] = useState(0);
	const [airingLeaving, setAiringLeaving] = useState(false);
	const [airingMoveBack, setAiringMoveBack] = useState(false);
	
	const airingToggleClear = () => {
		setAiringLeaving(false);
	}
	const increaseAiringIndex = () => {
		if (airing) {
			if (airingLeaving) return;

			setAiringLeaving(true);
			setAiringMoveBack(false);
			const totalMovies = airing.results.length - 1;
			const maxIndex = Math.ceil(totalMovies / offset) - 1;
			setAiringIndex((prev) => (prev === maxIndex ? 0 : prev + 1));
		}
	}
	const decreaseAiringIndex = () => {
		if (airing) {
			if (airingLeaving) return;

			setAiringLeaving(true);
			setAiringMoveBack(true);
			const totalMovies = airing.results.length - 1;
			const maxIndex = Math.ceil(totalMovies / offset) - 1;
			setAiringIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
		}
	}

	// On the air
	const [onTheAirIndex, setOnTheAirIndex] = useState(0);
	const [onTheAirLeaving, setOnTheAirLeaving] = useState(false);
	const [onTheAirMoveBack, setOnTheAirMoveBack] = useState(false);
	
	const onTheAirToggleClear = () => {
		setOnTheAirLeaving(false);
	}
	const increaseOnTheAirIndex = () => {
		if (airing) {
			if (onTheAirLeaving) return;

			setOnTheAirLeaving(true);
			setOnTheAirMoveBack(false);
			const totalMovies = airing.results.length - 1;
			const maxIndex = Math.ceil(totalMovies / offset) - 1;
			setOnTheAirIndex((prev) => (prev === maxIndex ? 0 : prev + 1));
		}
	}
	const decreaseOnTheAirIndex = () => {
		if (airing) {
			if (onTheAirLeaving) return;

			setOnTheAirLeaving(true);
			setOnTheAirMoveBack(true);
			const totalMovies = airing.results.length - 1;
			const maxIndex = Math.ceil(totalMovies / offset) - 1;
			setOnTheAirIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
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


	// modal popup
	const navigate = useNavigate();
	const matchShow = useMatch("/tv/:showId");
	// console.log(matchShow);
	const onOverlayClicked = () => {
		navigate("/tv");
	}
	const onBoxClicked = (showId: number) => {
		navigate(`/tv/${showId}`);
	}
	const { scrollY } = useScroll();
	const clickedShowId = matchShow?.params.showId ?? "0"
	const clickedShow = clickedShowId !== "0"
		?	temp.find((movie) => movie.id === +clickedShowId)
		: null;

	return (
		<Wrapper>
			{isLoading ? (
				<Loader>Loading...</Loader>
			) : (
				<>
					<MainBanner
						$bgPhoto={makeImagePath(airing?.results[0].backdrop_path || "")}
					>
						<MainTitle>{airing?.results[0].name}</MainTitle>
						<MainOverview>{airing?.results[0].overview}</MainOverview>
					</MainBanner>

					<AnimatePresence>
            {matchShow ? (
							<>
								<Overlay
									onClick={onOverlayClicked}
									exit={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									/>
								<ModalPopup
									style={{ top: scrollY.get() + 100 }}
									layoutId={matchShow.params.showId}
								>
									{clickedShow && (
										<>
											<ModalCover
												style={{
													backgroundImage: `linear-gradient(to top, black, transparent), url(${makeImagePath(
														clickedShow.backdrop_path,
														"w500"
													)})`,
												}}
											/>
											<ModalTitle>{clickedShow.name}</ModalTitle>
											<ModalOverview>{clickedShow.overview}</ModalOverview>
										</>
									)}
								</ModalPopup>
							</>
            ) : null}
          </AnimatePresence>

					<SliderTitle>Now Playing</SliderTitle>
					<Slider>
						<SliderLeftMover
							onClick={decreaseAiringIndex}
						>
							&larr;
						</SliderLeftMover>
						<AnimatePresence initial={false} onExitComplete={airingToggleClear} custom={airingMoveBack}>
							<Row
								variants={RowVariants}
								initial="hidden"
								animate="visible"
								exit="exit"
								custom={airingMoveBack}
								transition={{ type: "tween", duration: 1 }}
								key={airingIndex}
							>
								{airing?.results
									.slice(1)
									.slice(offset * airingIndex, offset * airingIndex + offset)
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
                        <h4>{movie.name}</h4>
                      </MovieInfo>
										</MovieBox>
									))
								}
							</Row>
						</AnimatePresence>
						<SliderRightMover
							onClick={increaseAiringIndex}
						>
							&rarr;
						</SliderRightMover>
					</Slider>

					<SliderTitle>On The Air</SliderTitle>
					<Slider>
						<SliderLeftMover
							onClick={decreaseOnTheAirIndex}
						>
							&larr;
						</SliderLeftMover>
						<AnimatePresence initial={false} onExitComplete={onTheAirToggleClear} custom={onTheAirMoveBack}>
							<Row
								variants={RowVariants}
								initial="hidden"
								animate="visible"
								exit="exit"
								custom={onTheAirMoveBack}
								transition={{ type: "tween", duration: 1 }}
								key={onTheAirIndex}
							>
								{onTheAir?.results
									.slice(offset * onTheAirIndex, offset * onTheAirIndex + offset)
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
                        <h4>{movie.name}</h4>
                      </MovieInfo>
										</MovieBox>
									))
								}
							</Row>
						</AnimatePresence>
						<SliderRightMover
							onClick={increaseOnTheAirIndex}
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
                        <h4>{movie.name}</h4>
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
                        <h4>{movie.name}</h4>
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
				</>
			)}
		</Wrapper>
	);
}

export default TvShow;