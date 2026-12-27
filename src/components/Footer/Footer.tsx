import { HStack, Text } from "@chakra-ui/react";
import React from "react";

export const Footer: React.FC = () => (
  <HStack px="8vw" py="8">
    <Text textStyle="xs" color="fg.subtle">
      &copy; 2026 Home By Dawn. All rights reserved.
    </Text>
  </HStack>
);
