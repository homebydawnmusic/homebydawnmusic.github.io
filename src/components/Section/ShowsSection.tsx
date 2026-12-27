import React, { useEffect } from "react";
import { InViewAnimation } from "../common/InViewAnimation";
import { Section } from "./Section";

export const ShowsSection: React.FC = () => {
  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src="https://widgetv3.bandsintown.com/main.min.js"]',
    );
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement("script");
    script.src = "https://widgetv3.bandsintown.com/main.min.js";
    script.charset = "utf-8";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <Section sectionId="shows" title="Shows">
      <InViewAnimation index={1}>
        <a
          className="bit-widget-initializer"
          data-artist-name="id_15644703"
          data-background-color="var(--bg-color)"
          data-separator-color="#6c2710"
          data-text-color="rgba(255,255,255,1)"
          data-font="Helvetica"
          data-button-label-capitalization="capitalize"
          data-location-capitalization="capitalize"
          data-venue-capitalization="capitalize"
          data-display-local-dates="true"
          data-local-dates-position="aboveUpcoming"
          data-display-past-dates="true"
          data-display-details="false"
          data-display-lineup="false"
          data-display-start-time="true"
          data-social-share-icon="true"
          data-date-format="MMM. DD YYYY"
          data-date-orientation="vertical"
          data-date-capitalization="uppercase"
          data-app-id="c4fbb1c9aedc5323d89f2dedc8a4cb64"
          data-bit-logo-color="rgba(255,255,255,1)"
        ></a>
      </InViewAnimation>
    </Section>
  );
};
