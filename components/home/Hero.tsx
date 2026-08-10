import { HeroVariant, type HeroConfig } from "@/components/home/HeroVariant";

// Variant A: pink band, cream wordmark reading straight through him.
const config: HeroConfig = {
  band: "band-pink",
  tone: "cream",
  placement: "cross",
};

export function Hero() {
  return <HeroVariant {...config} />;
}
