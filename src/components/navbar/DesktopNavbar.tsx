import { Box, HStack, Image, Link } from "@chakra-ui/react";
import React from "react";
import Logo from "../../assets/logotype-w.svg";
import { InViewAnimation } from "../common/InViewAnimation";
import "./DesktopNavbar.css";
import { Navlink } from "./Navlink";

export const DesktopNavbar: React.FC = () => {
  const navLinks = [
    <Navlink href="#shows" text="Shows" />,
    <Navlink href="#music" text="Music" />,
    <Navlink href="#live" text="Live" />,
    <Navlink href="#about" text="About" />,
    <Navlink href="#contact" text="Contact" />,
  ];

  return (
    <HStack
      className="navbar"
      px="8vw"
      py="4"
      justifyContent="space-between"
      position="fixed"
      top="0"
      left="0"
      zIndex="10"
      w="100%"
    >
      <InViewAnimation index={0}>
        <Link href="#home">
          <Box paddingTop="2">
            <Image
              className="navbar-logo"
              src={Logo}
              alt="Home By Dawn"
              width={192}
              opacity="0"
            />
          </Box>
        </Link>
      </InViewAnimation>
      <HStack gap="8">
        {navLinks.map((link, index) => (
          <InViewAnimation index={index}>{link}</InViewAnimation>
        ))}
      </HStack>
    </HStack>
  );
};
