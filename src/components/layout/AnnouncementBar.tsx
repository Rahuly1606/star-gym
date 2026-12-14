import { Marquee } from "@/components/ui/Marquee";
import { site } from "@/data/site";

/** Slim announcement strip with a restrained marquee. */
export function AnnouncementBar() {
  return (
    <div className="relative border-b border-line bg-ink-2">
      <Marquee
        className="py-[7px] font-mono text-[9px] uppercase tracking-[0.32em] text-fg-2 sm:text-[10px]"
        items={[
          "Train hard",
          "Stay consistent",
          "Become stronger",
          site.rating.score + "★ rated on Google",
          "Tadepalle · Andhra Pradesh",
        ]}
        duration={38}
      />
    </div>
  );
}
