import { CopyButtons } from "@/components/effects/CopyButtons";
import { CtaBands } from "@/components/effects/CtaBands";
import { InViewEffects } from "@/components/effects/InViewEffects";
import { StairScroll } from "@/components/effects/StairScroll";
import { HeaderMenus } from "@/components/HeaderMenus";
import { Agents } from "@/components/sections/Agents";
import { Community } from "@/components/sections/Community";
import { Cta } from "@/components/sections/Cta";
import { Customers } from "@/components/sections/Customers";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Infrastructure } from "@/components/sections/Infrastructure";
import { Manifesto } from "@/components/sections/Manifesto";
import { PhotonTwo } from "@/components/sections/PhotonTwo";
import { Platforms } from "@/components/sections/Platforms";
import { Security } from "@/components/sections/Security";

export default function Home() {
  return (
    <div className="relative w-full overflow-clip bg-page">
      <Header />
      <main>
        <Hero />
        <PhotonTwo />
        <Customers />
        <Infrastructure />
        <Security />
        <Community />
        <Agents />
        <Platforms />
        <Manifesto />
        <Cta />
      </main>
      <Footer />
      {/* Client-side behaviours that attach to the server-rendered markup. */}
      <StairScroll />
      <InViewEffects />
      <CtaBands />
      <HeaderMenus />
      <CopyButtons />
    </div>
  );
}
