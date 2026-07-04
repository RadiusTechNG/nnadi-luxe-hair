import Image from "next/image";
import Link from "next/link";
import { Sparkles, HandHeart, Feather, Truck } from "lucide-react";

const VALUES = [
  {
    icon: Sparkles,
    label: "Quality First",
    text: "100% human hair, sourced and inspected for softness, shine, and durability.",
  },
  {
    icon: HandHeart,
    label: "Beginner-Friendly",
    text: "Every wig is glueless-ready and easy to install, no salon visit required.",
  },
  {
    icon: Feather,
    label: "Minimal Shedding",
    text: "True to length, well-maintained hair that holds up to daily styling.",
  },
  {
    icon: Truck,
    label: "Nationwide Reach",
    text: "From our base in Awka, we deliver luxury hair to customers across Nigeria.",
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Story */}
      <section className="mb-16">
        <h1 className="font-heading text-4xl text-espresso mb-6 text-center">
          Our Story
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-ivory">
            <Image
              src="/images/founder.jpg"
              alt="Nnadi Divine Izuchukwu, Founder of Nnadi Luxe Hair"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-espresso/80 leading-relaxed mb-4">
              Nnadi Luxe Hair was founded by Nnadi Divine Izuchukwu, a
              professional hairstylist, author, and hair care educator based in
              Awka, Anambra. For years, Divine has helped people transform their
              hair and grow in confidence — a passion that grew into a luxury
              hair brand built on trust, quality, and genuine care.
            </p>
            <p className="text-espresso/80 leading-relaxed">
              What started as a personal mission to help clients feel their best
              has become a growing community of over 12,000 followers, with wigs
              delivered from Awka to customers nationwide.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="mb-16 bg-ivory rounded-lg py-12 px-6">
        <h2 className="font-heading text-3xl text-espresso mb-8 text-center">
          Our Mission &amp; Values
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {VALUES.map(({ icon: Icon, label, text }) => (
            <div
              key={label}
              className="flex flex-col items-center text-center gap-2"
            >
              <Icon className="text-gold" size={28} />
              <h3 className="font-medium text-espresso">{label}</h3>
              <p className="text-sm text-espresso/70">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-heading text-3xl text-espresso mb-4">
              Why Choose Us
            </h2>
            <p className="text-espresso/80 leading-relaxed mb-4">
              Every wig in our catalogue is hand-selected for softness, shine,
              and longevity. We believe great hair should feel effortless —
              that&apos;s why every piece we sell is beginner-friendly and
              glueless-ready, whether you&apos;re installing it yourself for the
              first time or you&apos;re a seasoned pro.
            </p>
            <Link
              href="/shop"
              className="inline-block bg-gold hover:bg-gold-light text-espresso font-medium px-6 py-3 rounded-md transition-colors"
            >
              Browse Our Collection
            </Link>
          </div>
          <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-ivory">
            <Image
              src="/images/products/layered-bounce-ombre-5by5-22inch.jpeg"
              alt="Nnadi Luxe Hair wig styling"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
