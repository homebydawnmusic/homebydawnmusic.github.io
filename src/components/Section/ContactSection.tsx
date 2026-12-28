import { Box, HStack, Image, VStack } from "@chakra-ui/react";
import React from "react";
import HomeByDawnLogo from "../../assets/logotype-w.svg";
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
      <InViewAnimation index={2}>
        <VStack alignItems="start">
          <HeaderText text="Listen" />
          <StyledLink href="https://open.spotify.com/artist/6g747HiZMhVxVcQS1t8LI4?si=RI_x14NmTHqC4Z0G_KDJdQ">
            Spotify
          </StyledLink>
          <StyledLink href="https://music.apple.com/us/artist/home-by-dawn/1622189463">
            Apple Music
          </StyledLink>
          <StyledLink href="https://soundcloud.com/homebydawnmusic">
            SoundCloud
          </StyledLink>
        </VStack>
      </InViewAnimation>
    </Box>
  );

  const follow = (
    <Box flex="1">
      <InViewAnimation index={3}>
        <VStack alignItems="start">
          <HeaderText text="Follow" />
          <StyledLink href="https://www.instagram.com/homebydawnmusic/">
            Instagram
          </StyledLink>
          <StyledLink href="https://www.tiktok.com/@homebydawnmusic">
            TikTok
          </StyledLink>
          <StyledLink href="https://www.youtube.com/@homebydawnmusic">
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
