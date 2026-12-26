import { Box, HStack } from "@chakra-ui/react";
import React from "react";
import ReactPlayer from "react-player/soundcloud";
import { Spotify } from "react-spotify-embed";
import { Section } from "./Section";

const SPOTIFY_URL =
  "https://open.spotify.com/artist/6g747HiZMhVxVcQS1t8LI4?si=f8NSupLmRJujp9vu8_smxg";
const SOUNDCLOUD_URL =
  "https://soundcloud.com/homebydawnmusic/sets/discography";

export const MusicSection: React.FC = () => {
  return (
    <Section sectionId="music" title="Music">
      <HStack gap="12">
        <Box>
          <Spotify link={SPOTIFY_URL} />
        </Box>
        <Box w="100%" maxWidth="breakpoint-sm">
          <ReactPlayer url={SOUNDCLOUD_URL} height={"380px"} width={"100%"} />
        </Box>
      </HStack>
    </Section>
  );
};
