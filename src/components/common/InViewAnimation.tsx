import { Box } from "@chakra-ui/react";
import React from "react";
import { useInView } from "react-intersection-observer";

export interface InViewAnimationProps {
  index?: number;
  children: React.ReactNode;
}

export const InViewAnimation: React.FC<InViewAnimationProps> = ({
  index = 0,
  children,
}) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const delay = `${index * 0.1}s`;

  return (
    <Box
      w="100%"
      h="100%"
      ref={ref}
      opacity={0}
      animationName={inView ? "fade-in, slide-from-bottom" : "none"}
      animationDuration="600ms"
      animationDelay={delay}
      animationFillMode="both"
    >
      {children}
    </Box>
  );
};
