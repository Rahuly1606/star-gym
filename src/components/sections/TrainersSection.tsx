import { SectionHeading } from "@/components/ui/SectionHeading";
import { TrainerShowcase } from "@/components/sections/TrainerShowcase";

export function TrainersSection() {
  return (
    <section id="instructors" className="section-pad scroll-mt-24 border-t border-line bg-ink-2">
      <div className="container-x">
        <SectionHeading
          eyebrow="07 — Instructors"
          title="Meet our instructors."
          accentWordIndex={2}
          description="The people behind the progress. Verified profiles for the STARS GYM coaching team are being finalised — until then, each slot below is clearly marked as awaiting details."
          link={{ label: "Trainers page", href: "/trainers" }}
        />
        <TrainerShowcase className="mt-14 lg:mt-20" />
      </div>
    </section>
  );
}
