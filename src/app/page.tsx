import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { ProgramsShowcase } from "@/components/sections/ProgramsShowcase";
import { ProgramPreview } from "@/components/sections/ProgramPreview";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TrainersSection } from "@/components/sections/TrainersSection";
import { MembershipSection } from "@/components/sections/MembershipSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "XYZ GYM — Premium Fitness Centre in Springfield",
  description:
    "Train hard, stay consistent, become stronger. XYZ GYM is a 4.8-rated fitness centre in Springfield with strength, cardio, functional and mobility training.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <ProgramsShowcase />
      <ProgramPreview />
      <BenefitsSection />
      <AboutSection />
      <TrainersSection />
      <MembershipSection />
      <GallerySection />
      <ReviewsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
