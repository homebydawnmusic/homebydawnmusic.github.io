import { Box, HStack, Image, VStack } from "@chakra-ui/react";
import React from "react";
import HomeByDawnLogo from "../../assets/logotype-w.svg";
import {
  APPLE_MUSIC_URL,
  INSTAGRAM_URL,
  SOUNDCLOUD_URL,
  SPOTIFY_URL,
  TIKTOK_URL,
  YOUTUBE_URL,
} from "../../constants";
import { useIsMobile } from "../../hooks/useIsMobile";
import { HeaderText } from "../common/HeaderText";
import { InViewAnimation } from "../common/InViewAnimation";
import { StyledLink } from "../common/StyledLink";
import { Section } from "./Section";

export const ContactSection: React.FC = () => {
  const isMobile = useIsMobile();
  const logoWidth = isMobile ? 320 : 256;

  const contact = (
    <Box flex="1">
      <InViewAnimation index={1}>
        <VStack alignItems="start">
          <HeaderText text="Contact" />
          <StyledLink href="mailto:kenny@gleammusicgroup.com">
            kenny@gleammusicgroup.com
          </StyledLink>
        </VStack>
      </InViewAnimation>
    </Box>
  );

  const listen = (
    <Box flex="1">
      <InViewAnimation index={isMobile ? 1 : 2}>
        <VStack alignItems="start">
          <HeaderText text="Listen" />
          <StyledLink href={SPOTIFY_URL} isExternal>
            Spotify
          </StyledLink>
          <StyledLink href={APPLE_MUSIC_URL} isExternal>
            Apple Music
          </StyledLink>
          <StyledLink href={SOUNDCLOUD_URL} isExternal>
            SoundCloud
          </StyledLink>
        </VStack>
      </InViewAnimation>
    </Box>
  );

  const follow = (
    <Box flex="1">
      <InViewAnimation index={isMobile ? 2 : 3}>
        <VStack alignItems="start">
          <HeaderText text="Follow" />
          <StyledLink href={INSTAGRAM_URL} isExternal>
            Instagram
          </StyledLink>
          <StyledLink href={TIKTOK_URL} isExternal>
            TikTok
          </StyledLink>
          <StyledLink href={YOUTUBE_URL} isExternal>
            YouTube
          </StyledLink>
        </VStack>
      </InViewAnimation>
    </Box>
  );

  return (
    <Section
      sectionId="contact"
      title={
        <Image src={HomeByDawnLogo} alt="Home By Dawn" width={logoWidth} />
      }
    >
      {isMobile ? (
        <VStack alignItems="start" gap="8">
          {contact}
          <HStack w="100%">
            {listen}
            {follow}
          </HStack>
        </VStack>
      ) : (
        <HStack gap="12" alignItems="start">
          {contact}
          {listen}
          {follow}
        </HStack>
      )}
    </Section>
  );
};
