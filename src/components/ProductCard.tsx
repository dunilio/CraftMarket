import type { Product } from "@/types/marketplace";

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  inBasketQty: number;
  onToggleFavorite: (id: number) => void;
  onAddToBasket: (product: Product) => void;
  onUpdateBasketQty: (productId: number, delta: number) => void;
  onSelectProduct: (product: Product) => void;
}

export default function ProductCard({
  product,
  isFavorite,
  inBasketQty,
  onToggleFavorite,
  onAddToBasket,
  onUpdateBasketQty,
  onSelectProduct,
}: ProductCardProps) {
  return (
    <article className="craft-card-shadow flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] transition-shadow">
      {/* Consistent 4:3 Image Frame with Badge & Favorite Button */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-surface-alt)]">
        <img
          src={product.imageUrl}
          alt={product.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-[#F4A261] px-2.5 py-1 text-xs font-bold tracking-wide text-white shadow-sm">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Remove ${product.title} from favorites`
              : `Add ${product.title} to favorites`
          }
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/95 text-base shadow-sm transition-colors ${
            isFavorite
              ? "text-[#F4A261]"
              : "text-[var(--color-text-muted)] hover:text-[#F4A261]"
          }`}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#2A9D8F]">
          <span>{product.category}</span>
        </div>

        <h3 className="mt-1.5 text-base font-bold leading-snug text-[var(--color-text)] sm:text-lg">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="text-left hover:text-[#2A9D8F]"
          >
            {product.title}
          </button>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm text-[var(--color-text-muted)]">
          {product.description}
        </p>

        {/* Pinned Bottom Price & Action Row */}
        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between border-t border-[var(--color-border)] pt-3">
            <span className="text-lg font-bold text-[#2A9D8F]">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="flex-1 rounded-lg border border-[#2A9D8F]/35 bg-[var(--color-surface-alt)] px-3 py-2 text-xs font-semibold text-[#2A9D8F] transition-colors hover:border-[#2A9D8F] hover:bg-[#2A9D8F]/10 sm:text-sm"
            >
              Details
            </button>

            {inBasketQty > 0 ? (
              <div
                role="group"
                aria-label={`Quantity in basket for ${product.title}`}
                className="flex flex-1 items-center justify-between overflow-hidden rounded-lg bg-[#2A9D8F] text-white"
              >
                <button
                  type="button"
                  onClick={() => onUpdateBasketQty(product.id, -1)}
                  aria-label={`Decrease quantity of ${product.title}`}
                  className="px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-[#218074]"
                >
                  -
                </button>
                <span className="px-1 text-xs font-bold text-white sm:text-sm">
                  {inBasketQty}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateBasketQty(product.id, 1)}
                  aria-label={`Increase quantity of ${product.title}`}
                  className="px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-[#218074]"
                >
                  +
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onAddToBasket(product)}
                className="flex-1 rounded-lg bg-[#2A9D8F] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#218074] sm:text-sm"
              >
                Add to Basket
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
