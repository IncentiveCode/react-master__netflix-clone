import styled from "styled-components";
import { motion } from "motion/react"

export const Wrapper = styled.div`
  background: black;
	padding-bottom: 60px;
`;

export const Loader = styled.div`
  height: 20vh;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const MainBanner = styled.div<{ $bgPhoto: string }>`
  height: 90vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 60px 60px 0 60px;
  background-image: linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 1)),
    url(${(props) => props.$bgPhoto});
  background-size: cover;
`;

export const MainTitle = styled.h2`
  font-size: 68px;
  font-weight: 400;
  margin-bottom: 20px;
`;

export const MainOverview = styled.p`
  font-size: 30px;
  width: 50%;
`;

export const SliderTitle = styled.h3`
  font-size: 40px;
  font-weight: 400;
  padding: 0 60px;
`;

export const Slider = styled.div`
  position: relative;
  padding: 0 60px;
  height: 200px;
  margin-bottom: 80px;
`;

const SliderMover = styled.button`
  position: absolute;
  top: 70px;
  background-color: transparent;
  color: white;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  font-size: 20px;
`;

export const SliderLeftMover = styled(SliderMover)`
  left: 12px;
`;

export const SliderRightMover = styled(SliderMover)`
  right: 12px;
`;

export const Row = styled(motion.div)`
  display: grid;
  gap: 5px;
  grid-template-columns: repeat(6, 1fr);
  position: absolute;
  width: calc(100% - 120px);
`;

export const RowVariants = {
	hidden: (isBack: boolean) => ({
		x: isBack ? -window.outerWidth - 5 : window.outerWidth + 5
	}),
	visible: {
		x: 0,
	},
	exit: (isBack: boolean) => ({
		x: isBack ? window.outerWidth + 5 : -window.outerWidth - 5
	}),
};

export const MovieBox = styled(motion.div)<{ $bgPhoto: string }>`
  background-color: white;
	background-image: url(${(props) => props.$bgPhoto});
	background-size: cover;
	background-position: center center;
  height: 200px;
  font-size: 66px;
  cursor: pointer;

  &:first-child {
    transform-origin: center left;
  }
  &:last-child {
    transform-origin: center right;
  }
`;

export const MovieInfo = styled(motion.div)`
  padding: 10px;
  background-color: ${(props) => props.theme.black.lighter};
  opacity: 0;
  position: absolute;
  width: 100%;
  bottom: 0;
  h4 {
    text-align: center;
    font-size: 18px;
  }
`;

export const Overlay = styled(motion.div)`
  position: fixed;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  opacity: 0;
`;

export const ModalPopup = styled(motion.div)`
  position: absolute;
  width: 40vw;
  height: 80vh;
  left: 0;
  right: 0;
  margin: 0 auto;
  border-radius: 15px;
  overflow: hidden;
  background-color: ${(props) => props.theme.black.lighter};
  z-index: 2;
`;

export const ModalCover = styled.div`
  width: 100%;
  background-size: cover;
  background-position: center center;
  height: 400px;
`;

export const ModalTitle = styled.h3`
  color: ${(props) => props.theme.white.lighter};
  padding: 20px;
  font-size: 46px;
  position: relative;
  top: -80px;
`;

export const ModalOverview = styled.p`
  padding: 20px;
  position: relative;
  top: -80px;
  color: ${(props) => props.theme.white.lighter};
`;