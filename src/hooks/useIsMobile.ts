import { useBreakpointValue } from "@chakra-ui/react";

export const useIsMobile = () => {
  return !useBreakpointValue({ base: false, md: true });
};
