import { HStack, VStack } from "@chakra-ui/react";
import React from "react";
import HomeByDawnLogo from "../../assets/logotype-w.svg";
import { HeaderText } from "../common/HeaderText";
import { InViewAnimation } from "../common/InViewAnimation";
import { StyledLink } from "../common/StyledLink";
import { Section } from "./Section";

export const ContactSection: React.FC = () => (
  <Section
    sectionId="contact"
    title={
      <InViewAnimation index={0}>
        <img src={HomeByDawnLogo} alt="Home By Dawn" width={256} />
      </InViewAnimation>
    }
  >
    <HStack gap="12" alignItems="start">
      <InViewAnimation index={1}>
        <VStack w="64" alignItems="start">
          <HeaderText text="Contact" />
          <StyledLink href="mailto:kenny@gleammusicgroup.com">
            kenny@gleammusicgroup.com
          </StyledLink>
        </VStack>
      </InViewAnimation>
      <InViewAnimation index={2}>
        <VStack w="64" alignItems="start">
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
      <InViewAnimation index={3}>
        <VStack w="64" alignItems="start">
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
    </HStack>
  </Section>
);
