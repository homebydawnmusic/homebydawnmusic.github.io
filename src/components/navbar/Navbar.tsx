import { Button, HStack } from "@chakra-ui/react";
import React from "react";
import HomeByDawnLogo from "../../assets/HomeByDawn-Logotype_W.svg";

export const Navbar: React.FC = () => (
  <HStack px="8vw" py="2" justifyContent="space-between">
    <img src={HomeByDawnLogo} alt="Home By Dawn" width={192} />
    <HStack>
      <Button>Shows</Button>
      <Button>Music</Button>
      <Button>Live</Button>
      <Button>Contact</Button>
    </HStack>
  </HStack>
);
