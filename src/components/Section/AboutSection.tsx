import { Box, HStack, Image, Show, Text, VStack } from "@chakra-ui/react";
import React from "react";
import AboutImage from "../../assets/about-720x1080.jpg";
import { Section } from "./Section";
import { useIsMobile } from "../../hooks/useIsMobile";
import { InViewAnimation } from "../common/InViewAnimation";

export const AboutSection: React.FC = () => {
  const isMobile = useIsMobile();

  const renderSpanText = (text: string) => (
    <Text as="span" fontWeight="semibold" color="orange.solid">
      {text}
    </Text>
  );

  const image = (
    <InViewAnimation index={isMobile ? 0 : 1}>
      <Image src={AboutImage} alt="Home By Dawn" />
    </InViewAnimation>
  );
  const text = (
    <VStack gap="4">
      <InViewAnimation index={isMobile ? 0 : 2}>
        <Text>
          San Francisco based producer Home By Dawn is already breaking through
          the electronic dance community with a motive to push progressive house
          toward the future while maintaining the emotion and nostalgia of the
          golden era. He draws inspiration from the progressive house giants
          such as {renderSpanText("Martin Garrix")},{" "}
          {renderSpanText("DubVision")}, and {renderSpanText("Audien")}, while
          incorporating hard-hitting, aggressive drums from modern bass house
          and trap music.
        </Text>
      </InViewAnimation>
      <InViewAnimation index={isMobile ? 0 : 3}>
        <Text>
          He has quickly garnered the support of music lovers worldwide with
          uplifting, vocal-driven tracks with official remixes for notable
          artists including {renderSpanText("ILLENIUM")} and{" "}
          {renderSpanText("William Black")}. In 2026, Home By Dawn was able to
          win both {renderSpanText("Dabin's Community DJ contest")} and{" "}
          {renderSpanText("Insomniac's Discovery Project")}, allowing him to
          perform at {renderSpanText("Stay In Bloom")} and{" "}
          {renderSpanText("Project Glow")} music festivals.
        </Text>
      </InViewAnimation>
      <InViewAnimation index={isMobile ? 0 : 4}>
        <Text>
          With a fervent passion for music and eagerness to build a worldwide
          community around a new wave of progressive house, Home By Dawn is set
          to have his biggest year yet.
        </Text>
      </InViewAnimation>
    </VStack>
  );

  return (
    <Section sectionId="about" title="About">
      <Show
        when={isMobile}
        fallback={
          <HStack w="100%" gap="8" alignItems="start">
            <Box w="30%">{image}</Box>
            <Box flex="1">{text}</Box>
          </HStack>
        }
      >
        <VStack gap="8">
          {image}
          {text}
        </VStack>
      </Show>
    </Section>
  );
};
