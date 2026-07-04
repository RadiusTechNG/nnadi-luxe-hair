import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { formatNaira, buildProductOrderLink } from "@/lib/whatsapp";
import ProductGallery from "@/components/shop/ProductGallery";
import ProductCard from "@/components/shop/ProductCard";
import { Star, MessageCircle } from "lucide-react";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

function StockLabel({ status, count }: { status: string; count?: number }) {
  if (status === "sold-out") {
    return <span className="text-red-700 font-medium">Sold Out</span>;
  }
  if (status === "low-stock") {
    return (
      <span className="text-amber-700 font-medium">
        Low Stock{count ? ` — Only ${count} left` : ""}
      </span>
    );
  }
  return <span className="text-green-700 font-medium">In Stock</span>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.texture === product.texture)
    .slice(0, 4);

  const fallbackRelated =
    relatedProducts.length > 0
      ? relatedProducts
      : products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumbs */}
      <nav className="text-sm text-espresso/60 mb-6">
        <Link href="/" className="hover:text-gold">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:text-gold">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <span className="text-espresso">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Gallery */}
        <ProductGallery images={product.images} productName={product.name} />

        {/* Info */}
        <div>
          <h1 className="font-heading text-3xl text-espresso mb-2">
            {product.name}
          </h1>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-0.5 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={
                    i < Math.round(product.rating) ? "currentColor" : "none"
                  }
                />
              ))}
            </div>
            <span className="text-sm text-espresso/60">
              {product.rating.toFixed(1)} ({product.reviewCount} reviews)
            </span>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl font-semibold text-gold">
              {formatNaira(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-espresso/40 line-through">
                {formatNaira(product.compareAtPrice)}
              </span>
            )}
          </div>

          <p className="text-espresso/80 mb-6 leading-relaxed">
            {product.description}
          </p>

          {/* Spec list */}
          <dl className="grid grid-cols-2 gap-y-3 gap-x-4 mb-6 border-t border-b border-espresso/10 py-4">
            <dt className="text-sm text-espresso/50">Texture</dt>
            <dd className="text-sm text-espresso font-medium">
              {product.texture}
            </dd>

            <dt className="text-sm text-espresso/50">Color</dt>
            <dd className="text-sm text-espresso font-medium">
              {product.color}
            </dd>

            <dt className="text-sm text-espresso/50">Closure Size</dt>
            <dd className="text-sm text-espresso font-medium">
              {product.closureSize}
            </dd>

            <dt className="text-sm text-espresso/50">Length</dt>
            <dd className="text-sm text-espresso font-medium">
              {product.length}
            </dd>

            <dt className="text-sm text-espresso/50">Weight</dt>
            <dd className="text-sm text-espresso font-medium">
              {product.weightGrams}g
            </dd>

            <dt className="text-sm text-espresso/50">Availability</dt>
            <dd className="text-sm">
              <StockLabel
                status={product.stockStatus}
                count={product.stockCount}
              />
            </dd>
          </dl>

          {/* Order button */}
          {product.stockStatus === "sold-out" ? (
            <button
              disabled
              className="w-full flex items-center justify-center gap-2 bg-espresso/20 text-espresso/50 font-medium py-4 rounded-md cursor-not-allowed"
            >
              Currently Sold Out
            </button>
          ) : (
            <a
              href={buildProductOrderLink(product)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-medium py-4 rounded-md transition-colors"
            >
              <MessageCircle size={20} />
              Order Now on WhatsApp
            </a>
          )}
        </div>
      </div>

      {/* Related products */}
      {fallbackRelated.length > 0 && (
        <div className="mt-16">
          <h2 className="font-heading text-2xl text-espresso mb-6">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {fallbackRelated.map((related) => (
              <ProductCard key={related.id} product={related} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
