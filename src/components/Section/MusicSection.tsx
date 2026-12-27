import { Box, HStack } from "@chakra-ui/react";
import React from "react";
import ReactPlayer from "react-player/soundcloud";
import { Spotify } from "react-spotify-embed";
import { InViewAnimation } from "../common/InViewAnimation";
import { Section } from "./Section";

const SPOTIFY_URL =
  "https://open.spotify.com/artist/6g747HiZMhVxVcQS1t8LI4?si=f8NSupLmRJujp9vu8_smxg";
const SOUNDCLOUD_URL =
  "https://soundcloud.com/homebydawnmusic/sets/discography";

export const MusicSection: React.FC = () => {
  return (
    <Section sectionId="music" title="Music">
      <HStack gap="12">
        <InViewAnimation index={1}>
          <Spotify link={SPOTIFY_URL} />
        </InViewAnimation>
        <Box w="100%" maxWidth="breakpoint-md">
          <InViewAnimation index={2}>
            <ReactPlayer url={SOUNDCLOUD_URL} height={"380px"} width={"100%"} />
          </InViewAnimation>
        </Box>
      </HStack>
    </Section>
  );
};
