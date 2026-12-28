import { Box, Image } from "@chakra-ui/react";
import React from "react";
import HeroImage from "../../assets/hero-800x1200.jpg";
import Logo from "../../assets/logotype-w.svg";
import { InViewAnimation } from "../common/InViewAnimation";

export const MobileHero: React.FC = () => (
  <Box
    backgroundImage={`linear-gradient( rgba(0, 0, 0, 0.25), rgba(0, 0, 0, 0.25) ),url(${HeroImage})`}
    backgroundSize="cover"
    backgroundPosition="center"
    animation="fade-in 600ms ease-out forwards"
    position="relative"
    top="0"
    h="95vh"
    display="flex"
    justifyContent="center"
    alignItems="start"
    px="8"
    py="40"
  >
    <InViewAnimation index={1}>
      <Image src={Logo} alt="Home By Dawn" />
    </InViewAnimation>
  </Box>
);
