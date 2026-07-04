import { Sparkles, HandHeart, Feather, Truck } from "lucide-react";

const BADGES = [
  { icon: Sparkles, label: "100% Human Hair" },
  { icon: HandHeart, label: "Beginner-Friendly & Glueless" },
  { icon: Feather, label: "Minimal Shedding" },
  { icon: Truck, label: "Nationwide Delivery" },
];

export default function TrustBadges() {
  return (
    <section className="bg-ivory py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        {BADGES.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex flex-col items-center text-center gap-2"
          >
            <Icon className="text-gold" size={28} />
            <span className="text-sm font-medium text-espresso">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
