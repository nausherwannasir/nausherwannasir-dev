import Image from "next/image";
import { site } from "@/lib/site";
import { Greeting } from "@/components/home/Greeting";

export type HeroPlacement = "cross" | "below" | "split";

export type HeroConfig = {
  /** Full-bleed band class, e.g. "band-cream" | "band-pink". */
  band: string;
  /** Which way the type reads against that band. */
  tone: "red" | "cream";
  /** Where the wordmark sits relative to the portrait. */
  placement: HeroPlacement;
};

// Entrances are CSS (.anim-up / .anim-in), not Framer Motion — nothing here is
// invisible unless the stylesheet itself fails to load.
export function HeroVariant({ band, tone, placement }: HeroConfig) {
  const solid = tone === "cream" ? "text-cream" : "text-red";
  const outline = tone === "cream" ? "text-outline-cream" : "text-outline";
  const onDark = tone === "cream";

  const Wordmark = ({ className = "" }: { className?: string }) => (
    <span className={`wordmark block text-center text-wordmark ${className}`}>
      <span className="block">nausherwan</span>
      <span className="block">nasir.</span>
    </span>
  );

  // "cross" sits the type over his chest; "below" hangs it clear of his face.
  const offset = placement === "cross" ? "bottom-[10%]" : "bottom-[-22%]";

  const portrait = (
    <div
      className="warm-photo anim-up relative z-10 w-full"
      style={{ animationDelay: "0.3s" }}
    >
      <Image
        src="/images/my-portrait-v4.png"
        alt="Nausherwan Nasir"
        width={704}
        height={776}
        priority
        sizes="(max-width: 640px) 78vw, 30rem"
        className="block h-auto w-full"
      />
    </div>
  );

  return (
    <section
      id="home"
      className={`${band} relative flex min-h-[88svh] flex-col items-center overflow-hidden pb-32 pt-24 sm:pt-28 ${
        onDark ? "text-cream" : ""
      }`}
    >
      {/* Cream on pink is only ~2.7:1 — fine for the giant wordmark, not for
          small text. Labels take the deep brown instead. */}
      <div className="anim-up relative z-30 text-center">
        <Greeting className={onDark ? "!text-ink" : ""} />
        <p className={`label mt-2 ${onDark ? "!text-ink/80" : ""}`}>
          Software Engineer — {site.location}
        </p>
      </div>

      {placement === "split" ? (
        // No overlap at all: one line above his head, one below. Pure sandwich.
        <div className="mt-auto flex w-[min(78vw,30rem)] flex-col items-center">
          <h1
            aria-label={site.name}
            className={`wordmark anim-up w-max text-wordmark leading-[0.86] ${solid}`}
            style={{ animationDelay: "0.1s" }}
          >
            nausherwan
          </h1>
          {portrait}
          <span
            aria-hidden="true"
            className={`wordmark anim-up -mt-[4%] w-max text-wordmark leading-[0.86] ${solid}`}
            style={{ animationDelay: "0.45s" }}
          >
            nasir.
          </span>
        </div>
      ) : (
        <div className="relative mt-auto w-[min(78vw,30rem)]">
          <div
            className={`pointer-events-none absolute inset-x-0 ${offset} z-0 flex justify-center`}
          >
            <h1
              aria-label={site.name}
              className={`anim-up w-max ${solid}`}
              style={{ animationDelay: "0.1s" }}
            >
              <Wordmark />
            </h1>
          </div>

          {portrait}

          {/* The reveal: same wordmark again, outline only, over the portrait. */}
          <div
            className={`pointer-events-none absolute inset-x-0 ${offset} z-20 flex justify-center`}
          >
            <div
              aria-hidden="true"
              className="anim-in w-max"
              style={{ animationDelay: "1.25s" }}
            >
              <Wordmark className={outline} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
