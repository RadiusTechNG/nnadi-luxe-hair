import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "@/components/shop/ProductCard";

export default function FeaturedProducts() {
  const featured = products.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-heading text-3xl text-espresso">Featured Wigs</h2>
        <Link
          href="/shop"
          className="text-gold hover:underline font-medium text-sm"
        >
          View All →
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
