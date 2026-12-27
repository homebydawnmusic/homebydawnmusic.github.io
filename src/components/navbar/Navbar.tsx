import { Button, HStack, Image } from "@chakra-ui/react";
import React from "react";
import Logo from "../../assets/logotype-w.svg";

export const Navbar: React.FC = () => (
  <HStack px="8vw" py="2" justifyContent="space-between">
    <Image src={Logo} alt="Home By Dawn" width={192} />
    <HStack>
      <Button>Shows</Button>
      <Button>Music</Button>
      <Button>Live</Button>
      <Button>Contact</Button>
    </HStack>
  </HStack>
);
