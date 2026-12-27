import { HStack, Link, VStack } from "@chakra-ui/react";
import React from "react";
import HomeByDawnLogo from "../../assets/logotype-w.svg";
import { HeaderText } from "../common/HeaderText";
import { Section } from "./Section";

export const ContactSection: React.FC = () => (
  <Section
    sectionId="contact"
    title={<img src={HomeByDawnLogo} alt="Home By Dawn" width={256} />}
  >
    <HStack gap="12" alignItems="start">
      <VStack w="64" alignItems="start">
        <HeaderText text="Contact" />
        <Link href="mailto:kenny@gleammusicgroup.com">
          kenny@gleammusicgroup.com
        </Link>
      </VStack>
      <VStack w="64" alignItems="start">
        <HeaderText text="Listen" />
        <Link href="https://open.spotify.com/artist/6g747HiZMhVxVcQS1t8LI4?si=RI_x14NmTHqC4Z0G_KDJdQ">
          Spotify
        </Link>
        <Link href="https://music.apple.com/us/artist/home-by-dawn/1622189463">
          Apple Music
        </Link>
        <Link href="https://soundcloud.com/homebydawnmusic">SoundCloud</Link>
      </VStack>
      <VStack w="64" alignItems="start">
        <HeaderText text="Follow" />
        <Link href="https://www.instagram.com/homebydawnmusic/">Instagram</Link>
        <Link href="https://www.tiktok.com/@homebydawnmusic">TikTok</Link>
        <Link href="https://www.youtube.com/@homebydawnmusic">YouTube</Link>
      </VStack>
    </HStack>
  </Section>
);
