import { BenefitsSection, ConsultantSection, Hero, ModelsSection, VideoSection } from "./sections";
import { SiteFrame } from "./site-frame";

export function HomePage({ modelSlug = "h3" }: { modelSlug?: string }) {
  return (
    <SiteFrame>
      <Hero slug={modelSlug} />
      <ModelsSection />
      <VideoSection modelSlug={modelSlug} title={`Видеообзор HAVAL ${modelSlug.toUpperCase()}`} />
      <BenefitsSection />
      <ConsultantSection />
    </SiteFrame>
  );
}
