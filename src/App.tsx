import { Footer } from "./components/Footer/Footer";
import { Hero } from "./components/Hero/Hero";
import { Navbar } from "./components/Navbar/Navbar";
import { PageLoader } from "./components/PageLoader/PageLoader";
import { AboutSection } from "./components/Section/AboutSection";
import { ContactSection } from "./components/Section/ContactSection";
import { LiveSection } from "./components/Section/LiveSection";
import { MusicSection } from "./components/Section/MusicSection";
import { ShowsSection } from "./components/Section/ShowsSection";
import { SectionSeparator } from "./components/common/SectionSeparator";

function App() {
  return (
    <PageLoader>
      <Navbar />
      <Hero />
      <ShowsSection />
      <SectionSeparator />
      <MusicSection />
      <SectionSeparator />
      <LiveSection />
      <SectionSeparator />
      <AboutSection />
      <SectionSeparator />
      <ContactSection />
      <SectionSeparator length="8vw" />
      <Footer />
    </PageLoader>
  );
}

export default App;
