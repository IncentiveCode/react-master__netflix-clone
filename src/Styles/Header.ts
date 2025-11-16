import styled from "styled-components";
import { motion } from "motion/react"

export const HeaderNav = styled(motion.nav)`
	display: flex;
  justify-content: space-between;
  align-items: center;
  position: fixed;
  width: 100%;
  top: 0;
  font-size: 14px;
  padding: 20px 60px;
  color: white;
	z-index: 1;
`;

export const HeaderVariants = {
	top: {
		backgroundColor: "rgba(0, 0, 0, 0)",
	},
	scroll: {
		backgroundColor: "rgba(0, 0, 0, 1)",
	},
};

export const HeaderCol = styled.div`
  display: flex;
  align-items: center;
`;

export const Logo = styled(motion.svg)`
  margin-right: 50px;
  width: 95px;
  height: 25px;
  fill: ${(props) => props.theme.red};
  path {
    stroke-width: 6px;
    stroke: white;
  }
`;

export const LogoVariants = {
	normal: {
		fillOpacity: 1,
	},
	active: {
		fillOpacity: [0, 1, 0],
		transition: {
			repeat: Infinity,
			duration: 1,
		},
	}
};

export const HeaderItems = styled.ul`
	display: flex;
	align-items: center;
	gap: 20px;
`;

export const HeaderItem = styled.li`
	display: flex;
	flex-direction: column;
	justify-content: center;
	position: relative;
	color: ${(props) => props.theme.white.darker};
	transition: color 0.3s ease-in-out;
	&:hover {
		color: ${(props) => props.theme.white.lighter};
	}
`;

export const HeaderItemMarker = styled(motion.span)`
	position: absolute;
	width: 5px;
	height: 5px;
	border-radius: 5px;
	bottom: -5px;
	left: 0;
	right: 0;
	margin: 0 auto;
	background-color: ${(props) => props.theme.red};
`;

export const HeaderSearch = styled.form`
	display: flex;
	align-items: center;
	position: relative;
	color: white;
	svg {
		height: 25px;
	}
`;

export const SearchInput = styled(motion.input)`
	position: absolute;
	right: -4px;
	padding: 5px 8px 4px 44px;
	z-index: -1;
	color: white;
	font-size: 16px;
	background-color: transparent;
	border: 1px solid ${(props) => props.theme.white.lighter};
	transform-origin: right center;
`;

export interface IForm {
	keyword: string;
}