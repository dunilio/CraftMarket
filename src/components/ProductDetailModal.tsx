import Image from "next/image";
import type { Product } from "@/types/marketplace";

interface ProductDetailModalProps {
  product: Product | null;
  isFavorite: boolean;
  inBasketQty: number;
  onClose: () => void;
  onToggleFavorite: (id: number) => void;
  onAddToBasket: (product: Product) => void;
  onUpdateBasketQty: (productId: number, delta: number) => void;
}

export default function ProductDetailModal({
  product,
  isFavorite,
  inBasketQty,
  onClose,
  onToggleFavorite,
  onAddToBasket,
  onUpdateBasketQty,
}: ProductDetailModalProps) {
  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-alt)] px-3 py-1.5 text-xs font-semibold text-[var(--color-text)] hover:border-[#2A9D8F]"
        >
          Close ✕
        </button>

        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)]">
            <Image
              src={product.imageUrl}
              alt={product.imageAlt}
              width={800}
              height={600}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2A9D8F]">
                {product.category}
              </span>
              {product.badge && (
                <span className="rounded-full bg-[#F4A261] px-2.5 py-0.5 text-xs font-bold text-white">
                  {product.badge}
                </span>
              )}
            </div>

            <h2
              id="modal-product-title"
              className="mt-2 text-xl font-bold text-[var(--color-text)] sm:text-2xl"
            >
              {product.title}
            </h2>

            <p className="mt-3 text-2xl font-bold text-[#2A9D8F]">
              ${product.price.toFixed(2)}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text)]">
              {product.description}
            </p>

            <dl className="mt-4 space-y-2 border-t border-[var(--color-border)] pt-3 text-xs sm:text-sm">
              <div>
                <dt className="font-semibold text-[var(--color-text)]">Materials:</dt>
                <dd className="text-[var(--color-text-muted)]">{product.materials}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--color-text)]">Dimensions:</dt>
                <dd className="text-[var(--color-text-muted)]">{product.dimensions}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--color-text)]">Studio Lead Time:</dt>
                <dd className="text-[var(--color-text-muted)]">{product.leadTime}</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {inBasketQty > 0 ? (
                <div
                  role="group"
                  aria-label={`Adjust basket quantity for ${product.title}`}
                  className="flex flex-1 items-center justify-between overflow-hidden rounded-lg bg-[#2A9D8F] text-white"
                >
                  <button
                    type="button"
                    onClick={() => onUpdateBasketQty(product.id, -1)}
                    aria-label={`Decrease quantity of ${product.title}`}
                    className="px-4 py-2.5 text-base font-bold text-white transition-colors hover:bg-[#218074]"
                  >
                    -
                  </button>
                  <span className="text-sm font-bold text-white">
                    In Basket: {inBasketQty}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateBasketQty(product.id, 1)}
                    aria-label={`Increase quantity of ${product.title}`}
                    className="px-4 py-2.5 text-base font-bold text-white transition-colors hover:bg-[#218074]"
                  >
                    +
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onAddToBasket(product)}
                  className="flex-1 rounded-lg bg-[#2A9D8F] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#218074]"
                >
                  Add to Basket
                </button>
              )}

              <button
                type="button"
                onClick={() => onToggleFavorite(product.id)}
                aria-pressed={isFavorite}
                className="rounded-lg border border-[#F4A261] bg-[#F4A261]/15 px-4 py-2.5 text-sm font-semibold text-[#1c2526] hover:bg-[#F4A261]/30"
              >
                {isFavorite ? "♥ Saved" : "♡ Save"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
