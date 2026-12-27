import { Box, Image } from "@chakra-ui/react";
import React from "react";
import HeroImageDesktop from "../../assets/hero-1920x1080.png";
import Logo from "../../assets/logotype-w.svg";

export const Hero: React.FC = () => (
  <section id="home">
    <Box
      backgroundImage={`linear-gradient( rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2) ),url(${HeroImageDesktop})`}
      backgroundSize="cover"
      backgroundPosition="center"
      position="relative"
      top="0"
      h="95vh"
      display="flex"
      justifyContent="center"
      alignItems="start"
      p="40"
    >
      <Image src={Logo} w="70vw" />
    </Box>
  </section>
);
