import { HStack, Image, Link } from "@chakra-ui/react";
import React from "react";
import Logo from "../../assets/logotype-w.svg";
import { Navlink } from "./Navlink";
import "./Navbar.css";

export const Navbar: React.FC = () => (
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
    <Link href="#home">
      <Image
        className="navbar-logo"
        src={Logo}
        alt="Home By Dawn"
        width={192}
        opacity="0"
      />
    </Link>
    <HStack gap="8">
      <Navlink href="#shows" text="Shows" />
      <Navlink href="#music" text="Music" />
      <Navlink href="#live" text="Live" />
      <Navlink href="#contact" text="Contact" />
    </HStack>
  </HStack>
);
