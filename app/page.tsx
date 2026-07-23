import Image from "next/image";
import UpdatedHero from '../components/hero/UpdatedHero'
import NewProjects from "../components/projects/NewProjects";
import ExpertisePreview from "../components/Sections/ExpertisePreview";
import MarqueeText from "../components/Sections/MarqueeText";
import CareerJourney from "../components/about/CareerJourney";
import Awards from "../components/about/Awards";
import MarqueeLogo from "../components/Sections/MarqueeLogo";
import Stats from "../components/about/Stats"

// SEO metadata — replaces <title> tag
export const metadata = {
  title: 'Home',
  description: 'Welcome to my portfolio - developer, designer & creator.',
};

export default function Home() {
  return (
    <div className="flex flex-col">
      <UpdatedHero />
      <MarqueeLogo />

      <NewProjects />
      <Stats />
      <ExpertisePreview />

      <MarqueeText />
      {/* <CareerJourney /> */}
      <Awards />
      {/* 
     
      <ContactUs /> */}
    </div>
  );
}