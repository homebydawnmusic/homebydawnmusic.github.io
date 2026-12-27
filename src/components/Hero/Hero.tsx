import { Box, Image } from "@chakra-ui/react";
import React from "react";
import HeroImageDesktop from "../../assets/hero-1920x1080.jpg";
import Logo from "../../assets/logotype-w.svg";
import { InViewAnimation } from "../common/InViewAnimation";

export const Hero: React.FC = () => (
  <section id="home">
    <Box
      backgroundImage={`linear-gradient( rgba(0, 0, 0, 0.25), rgba(0, 0, 0, 0.25) ),url(${HeroImageDesktop})`}
      backgroundSize="cover"
      backgroundPosition="center"
      animation="fade-in 600ms ease-out forwards"
      position="relative"
      top="0"
      h="95vh"
      display="flex"
      justifyContent="center"
      alignItems="start"
      p="40"
    >
      <InViewAnimation index={1}>
        <Image src={Logo} w="70vw" />
      </InViewAnimation>
    </Box>
  </section>
);
