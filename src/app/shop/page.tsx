"use client";

import { useState, useMemo } from "react";
import { products } from "@/data/products";
import { WigTexture, WigColor, ClosureSize } from "@/types";
import ProductCard from "@/components/shop/ProductCard";
import FilterPanel from "@/components/shop/FilterPanel";
import { SlidersHorizontal, X } from "lucide-react";

type SortOption = "featured" | "price-asc" | "price-desc";

export default function ShopPage() {
  const [selectedTextures, setSelectedTextures] = useState<WigTexture[]>([]);
  const [selectedColors, setSelectedColors] = useState<WigColor[]>([]);
  const [selectedClosures, setSelectedClosures] = useState<ClosureSize[]>([]);
  const [sortOption, setSortOption] = useState<SortOption>("featured");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const priceBounds = useMemo(() => {
    const prices = products.map((p) => p.price);
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }, []);

  const [priceRange, setPriceRange] = useState({
    min: priceBounds.min,
    max: priceBounds.max,
  });

  function toggleValue<T>(list: T[], value: T, setter: (val: T[]) => void) {
    setter(
      list.includes(value) ? list.filter((v) => v !== value) : [...list, value],
    );
  }

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesTexture =
        selectedTextures.length === 0 ||
        selectedTextures.includes(product.texture);
      const matchesColor =
        selectedColors.length === 0 || selectedColors.includes(product.color);
      const matchesClosure =
        selectedClosures.length === 0 ||
        selectedClosures.includes(product.closureSize);
      const matchesPrice =
        product.price >= priceRange.min && product.price <= priceRange.max;

      return matchesTexture && matchesColor && matchesClosure && matchesPrice;
    });

    if (sortOption === "price-asc") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOption === "price-desc") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else {
      result = [...result].sort(
        (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0),
      );
    }

    return result;
  }, [
    selectedTextures,
    selectedColors,
    selectedClosures,
    priceRange,
    sortOption,
  ]);

  function clearAllFilters() {
    setSelectedTextures([]);
    setSelectedColors([]);
    setSelectedClosures([]);
    setPriceRange({ min: priceBounds.min, max: priceBounds.max });
  }

  const filterPanelProps = {
    selectedTextures,
    selectedColors,
    selectedClosures,
    minPrice: priceRange.min,
    maxPrice: priceRange.max,
    priceBounds,
    onToggleTexture: (t: WigTexture) =>
      toggleValue(selectedTextures, t, setSelectedTextures),
    onToggleColor: (c: WigColor) =>
      toggleValue(selectedColors, c, setSelectedColors),
    onToggleClosure: (c: ClosureSize) =>
      toggleValue(selectedClosures, c, setSelectedClosures),
    onPriceChange: (min: number, max: number) => setPriceRange({ min, max }),
    onClearAll: clearAllFilters,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading text-3xl text-espresso">Shop All Wigs</h1>

        <div className="flex items-center gap-3">
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value as SortOption)}
            className="border border-espresso/20 rounded px-3 py-2 text-sm text-espresso bg-white"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>

          <button
            onClick={() => setIsDrawerOpen(true)}
            className="lg:hidden flex items-center gap-2 border border-espresso/20 rounded px-3 py-2 text-sm text-espresso"
          >
            <SlidersHorizontal size={16} />
            Filters
          </button>
        </div>
      </div>

      <div className="flex gap-10">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <FilterPanel {...filterPanelProps} />
        </aside>

        {/* Product grid */}
        <div className="flex-1">
          <p className="text-sm text-espresso/60 mb-4">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "product" : "products"}
          </p>
          {filteredProducts.length === 0 ? (
            <p className="text-espresso/60 py-12 text-center">
              No wigs match your filters. Try adjusting your selection.
            </p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-espresso/50"
            onClick={() => setIsDrawerOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-cream p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <span className="font-heading text-lg text-espresso">
                Filters
              </span>
              <button
                onClick={() => setIsDrawerOpen(false)}
                aria-label="Close filters"
              >
                <X size={22} className="text-espresso" />
              </button>
            </div>
            <FilterPanel {...filterPanelProps} />
            <button
              onClick={() => setIsDrawerOpen(false)}
              className="w-full mt-4 bg-gold text-espresso font-medium py-3 rounded-md"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
