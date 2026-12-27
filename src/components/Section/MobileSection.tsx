import { Box, VStack } from "@chakra-ui/react";
import React from "react";
import { HeaderText } from "../common/HeaderText";
import { InViewAnimation } from "../common/InViewAnimation";
import type { SectionProps } from "./Section";

export interface MobileSectionProps extends SectionProps {}

export const MobileSection: React.FC<MobileSectionProps> = ({
  sectionId,
  title,
  children,
}) => (
  <section id={sectionId}>
    <VStack px="8" py="12" alignItems="start" gap="8">
      <Box w="100%">
        <InViewAnimation index={0}>
          {typeof title === "string" ? (
            <HeaderText text={title} />
          ) : (
            <>{title}</>
          )}
        </InViewAnimation>
      </Box>
      <Box w="100%">{children}</Box>
    </VStack>
  </section>
);
