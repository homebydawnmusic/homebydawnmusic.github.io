import { Box, HStack, VStack } from "@chakra-ui/react";
import React from "react";
import ReactPlayer from "react-player/soundcloud";
import { useIsMobile } from "../../hooks/useIsMobile";
import { InViewAnimation } from "../common/InViewAnimation";
import { Section } from "./Section";

const SPOTIFY_URL =
  "https://open.spotify.com/embed/artist/6g747HiZMhVxVcQS1t8LI4?utm_source=generator&si=49709b889145464f";
const SOUNDCLOUD_URL =
  "https://soundcloud.com/homebydawnmusic/sets/discography";

const DESKTOP_WIDGET_HEIGHT = 352;
const MOBILE_WIDGET_HEIGHT = 152;

export const MusicSection: React.FC = () => {
  const isMobile = useIsMobile();

  const DesktopSpotify = (
    <Box flex="1">
      <InViewAnimation index={1}>
        <iframe
          data-testid="embed-iframe"
          style={{ borderRadius: "12px" }}
          src={SPOTIFY_URL}
          width="100%"
          height={DESKTOP_WIDGET_HEIGHT}
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        ></iframe>
      </InViewAnimation>
    </Box>
  );

  const MobileSpotify = (
    <Box w="100%">
      <InViewAnimation index={1}>
        <iframe
          data-testid="embed-iframe"
          style={{ borderRadius: "12px" }}
          src={SPOTIFY_URL}
          width="100%"
          height={MOBILE_WIDGET_HEIGHT}
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        ></iframe>
      </InViewAnimation>
    </Box>
  );

  const DesktopSoundCloud = (
    <Box flex="1">
      <InViewAnimation index={2}>
        <ReactPlayer
          url={SOUNDCLOUD_URL}
          height={DESKTOP_WIDGET_HEIGHT}
          width={"100%"}
        />
      </InViewAnimation>
    </Box>
  );

  const MobileSoundCloud = (
    <Box w="100%">
      <InViewAnimation index={1}>
        <ReactPlayer
          url={SOUNDCLOUD_URL}
          height={DESKTOP_WIDGET_HEIGHT}
          width={"100%"}
        />
      </InViewAnimation>
    </Box>
  );

  return (
    <Section sectionId="music" title="Music">
      {isMobile ? (
        <VStack gap="8">
          {MobileSpotify}
          {MobileSoundCloud}
        </VStack>
      ) : (
        <HStack gap="8">
          {DesktopSpotify}
          {DesktopSoundCloud}
        </HStack>
      )}
    </Section>
  );
};
