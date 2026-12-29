import {
  Box,
  CloseButton,
  Dialog,
  HStack,
  IconButton,
  Image,
  Link,
  Portal,
  VStack,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { BsAppleMusic } from "react-icons/bs";
import {
  FaInstagram,
  FaSoundcloud,
  FaSpotify,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";
import { TfiMenu } from "react-icons/tfi";
import Logo from "../../assets/logotype-w.svg";
import {
  APPLE_MUSIC_URL,
  INSTAGRAM_URL,
  SOUNDCLOUD_URL,
  SPOTIFY_URL,
  TIKTOK_URL,
  YOUTUBE_URL,
} from "../../constants";
import { IconLink } from "../common/IconLink";
import { InViewAnimation } from "../common/InViewAnimation";
import { SectionSeparator } from "../common/SectionSeparator";
import { Navlink } from "./Navlink";

export const MobileNavbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 64);
    };

    handleScroll(); // Check initial scroll position on mount
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setOpen(false);

    // Small delay ensures the dialog unlocks body scroll before scrolling
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      element?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const navLinks = [
    <Navlink
      href="#shows"
      text="Shows"
      size="2xl"
      onClick={() => handleNavigate("shows")}
    />,
    <Navlink
      href="#music"
      text="Music"
      size="2xl"
      onClick={() => handleNavigate("music")}
    />,
    <Navlink
      href="#live"
      text="Live"
      size="2xl"
      onClick={() => handleNavigate("live")}
    />,
    <Navlink
      href="#about"
      text="About"
      size="2xl"
      onClick={() => handleNavigate("about")}
    />,
    <Navlink
      href="#contact"
      text="Contact"
      size="2xl"
      onClick={() => handleNavigate("contact")}
    />,
  ];

  const iconLinks: [React.JSX.Element, string][] = [
    [<FaSpotify />, SPOTIFY_URL],
    [<BsAppleMusic />, APPLE_MUSIC_URL],
    [<FaSoundcloud />, SOUNDCLOUD_URL],
    [<FaInstagram />, INSTAGRAM_URL],
    [<FaTiktok />, TIKTOK_URL],
    [<FaYoutube />, YOUTUBE_URL],
  ];

  const renderLogo = (opacity: number) => (
    <InViewAnimation index={0}>
      <Link href="#home">
        <Box paddingTop="2">
          <Image
            src={Logo}
            alt="Home By Dawn"
            width={192}
            opacity={opacity}
            transition="opacity 250ms ease"
          />
        </Box>
      </Link>
    </InViewAnimation>
  );

  return (
    <HStack
      px="8"
      py="4"
      justifyContent="space-between"
      position="fixed"
      top="0"
      left="0"
      zIndex="10"
      w="100%"
      bg={isScrolled ? "var(--bg-color)" : "transparent"}
      transition="background-color 250ms ease"
    >
      {renderLogo(isScrolled ? 1 : 0)}
      <Dialog.Root
        size="full"
        motionPreset="slide-in-bottom"
        open={open}
        onOpenChange={(e) => setOpen(e.open)}
        restoreFocus={false}
      >
        <Dialog.Trigger asChild>
          <IconButton
            aria-label="Menu"
            variant="ghost"
            size="lg"
            p="0"
            minW="auto"
            h="auto"
          >
            <TfiMenu />
          </IconButton>
        </Dialog.Trigger>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content bg="var(--bg-color)">
              <Dialog.Header px="8" py="4">
                {renderLogo(1)}
              </Dialog.Header>
              <Dialog.Body display="flex" flexDirection="column" px="8">
                <VStack flex="1" justify="center" gap="8">
                  {navLinks.map((link, index) => (
                    <InViewAnimation index={index}>{link}</InViewAnimation>
                  ))}
                </VStack>
              </Dialog.Body>
              <SectionSeparator />
              <Dialog.Footer justifyContent="center" px="8" py="4">
                <HStack gap="0">
                  {iconLinks.map(([icon, url], index) => (
                    <IconLink icon={icon} href={url} index={index} />
                  ))}
                </HStack>
              </Dialog.Footer>
              <Dialog.CloseTrigger asChild top="0" insetEnd="4">
                <CloseButton size="2xl" p="0" />
              </Dialog.CloseTrigger>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </HStack>
  );
};
