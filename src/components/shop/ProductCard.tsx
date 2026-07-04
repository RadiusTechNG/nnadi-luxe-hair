import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types";
import { formatNaira } from "@/lib/whatsapp";

interface ProductCardProps {
  product: Product;
}

function getBadge(
  product: Product,
): { label: string; className: string } | null {
  if (product.stockStatus === "sold-out") {
    return { label: "Sold Out", className: "bg-espresso text-cream" };
  }
  if (product.compareAtPrice) {
    return { label: "Sale", className: "bg-gold text-espresso" };
  }
  if (product.stockStatus === "low-stock") {
    return {
      label: `Only ${product.stockCount ?? "few"} left`,
      className: "bg-espresso/80 text-cream",
    };
  }
  return null;
}

export default function ProductCard({ product }: ProductCardProps) {
  const badge = getBadge(product);

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group block bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="relative w-full aspect-square bg-ivory overflow-hidden">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {badge && (
          <span
            className={`absolute top-3 left-3 text-xs font-medium px-2 py-1 rounded ${badge.className}`}
          >
            {badge.label}
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-heading text-base text-espresso truncate">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-gold font-semibold">
            {formatNaira(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-espresso/40 text-sm line-through">
              {formatNaira(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
