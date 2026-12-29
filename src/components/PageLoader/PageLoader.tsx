import { Box, Center, defaultSystem } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { ScaleLoader } from "react-spinners";
import { useIsMobile } from "../../hooks/useIsMobile";
import DesktopHeroImage from "../../assets/hero-1920x1080.jpg";
import MobileHeroImage from "../../assets/hero-800x1200.jpg";

export interface PageLoaderProps {
  children: React.ReactNode;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const isMobile = useIsMobile();

  useEffect(() => {
    // 1. Preload the hero background image in memory
    const img = new window.Image();
    img.src = isMobile ? MobileHeroImage : DesktopHeroImage;

    const imageReady = new Promise<void>((resolve) => {
      if (img.complete) resolve();
      else {
        img.onload = () => resolve();
        img.onerror = () => resolve(); // Don't block forever if an image fails
      }
    });

    // 2. Wait for the window load event (fonts, stylesheets, scripts)
    const windowReady = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });

    // 3. Reveal once both are ready (with a safety fallback timeout)
    const timeout = new Promise<void>((resolve) => setTimeout(resolve, 2500));

    Promise.race([Promise.all([imageReady, windowReady]), timeout]).then(() => {
      // Remove the overlay from the DOM after the 300ms fade-out completes
      setTimeout(() => setIsLoading(false), 300);
    });
  }, []);

  return isLoading ? (
    <Center h="100vh">
      <ScaleLoader
        color={defaultSystem.token.var("colors.orange.solid")}
        height={32}
        width={8}
        radius={20}
        margin={8}
        barCount={isMobile ? 8 : 16}
        speedMultiplier={3}
      />
    </Center>
  ) : (
    <Box>{children}</Box>
  );
};
