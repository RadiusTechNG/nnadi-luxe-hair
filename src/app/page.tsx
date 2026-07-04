import Hero from "@/components/home/Hero";
import TrustBadges from "@/components/home/TrustBadges";
import SocialProof from "@/components/home/SocialProof";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Newsletter from "@/components/home/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <SocialProof />
      <FeaturedProducts />
      <Newsletter />
    </>
  );
}
