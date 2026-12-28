import { Box, Text, VStack } from "@chakra-ui/react";
import React from "react";
import LiteYouTubeEmbed from "react-lite-youtube-embed";
import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";
import { InViewAnimation } from "../common/InViewAnimation";
import { Section } from "./Section";

export const LiveSection: React.FC = () => (
  <Section sectionId="live" title="Live Sets">
    <InViewAnimation index={1}>
      <VStack alignItems="start" gap="4">
        <Box w="100%" maxWidth="lg">
          <LiteYouTubeEmbed
            id="7RB7qytaCWQ"
            title="Home By Dawn for KAYA! @ F8 San Francisco 2026"
            lazyLoad
          />
        </Box>
        <Box>
          <Text>F8</Text>
          <Text fontSize="sm" color="fg.muted">
            San Francisco, 2026
          </Text>
        </Box>
      </VStack>
    </InViewAnimation>
  </Section>
);
