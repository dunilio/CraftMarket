"use client";

import { useState } from "react";
import Image from "next/image";
import type { BasketItem } from "@/types/marketplace";

interface BasketDrawerProps {
  isOpen: boolean;
  items: BasketItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: number, delta: number) => void;
  onClearBasket: () => void;
}

export default function BasketDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onClearBasket,
}: BasketDrawerProps) {
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  function handleCheckout() {
    setOrderSubmitted(true);
    onClearBasket();
    setTimeout(() => {
      setOrderSubmitted(false);
      onClose();
    }, 2200);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="basket-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
          <h2 id="basket-drawer-title" className="text-lg font-bold text-[var(--color-text)]">
            Shopping Basket
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping basket"
            className="rounded-lg border border-[var(--color-border)] px-2.5 py-1 text-xs font-semibold hover:border-[#2A9D8F]"
          >
            Close ✕
          </button>
        </div>

        <div className="mt-4 flex-1 overflow-y-auto">
          {orderSubmitted ? (
            <div className="rounded-xl border border-[#2A9D8F]/30 bg-[#2A9D8F]/10 p-5 text-center text-[#1c2526]">
              <p className="text-base font-bold text-[#2A9D8F]">Reservation Placed!</p>
              <p className="mt-1 text-sm">
                Thank you for supporting eco-friendly handmade craft. Our team will confirm delivery details shortly.
              </p>
            </div>
          ) : items.length === 0 ? (
            <p className="py-12 text-center text-sm text-[var(--color-text-muted)]">
              Your basket is currently empty. Add handmade items from the catalogue to place an order.
            </p>
          ) : (
            <ul className="space-y-4">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3"
                >
                  <Image
                    src={product.imageUrl}
                    alt={product.imageAlt}
                    width={64}
                    height={64}
                    sizes="64px"
                    className="h-16 w-16 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[var(--color-text)]">
                      {product.title}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      ${product.price.toFixed(2)} each
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(product.id, -1)}
                        aria-label={`Decrease quantity of ${product.title}`}
                        className="h-7 w-7 rounded border border-[var(--color-border)] bg-[var(--color-surface)] text-sm font-bold hover:border-[#2A9D8F]"
                      >
                        -
                      </button>
                      <span className="min-w-[1.5rem] text-center text-xs font-semibold">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(product.id, 1)}
                        aria-label={`Increase quantity of ${product.title}`}
                        className="h-7 w-7 rounded border border-[var(--color-border)] bg-[var(--color-surface)] text-sm font-bold hover:border-[#2A9D8F]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-[#2A9D8F]">
                    ${(product.price * quantity).toFixed(2)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !orderSubmitted && (
          <div className="border-t border-[var(--color-border)] pt-4">
            <div className="flex items-center justify-between text-base font-bold">
              <span>Subtotal</span>
              <span className="text-[#2A9D8F]">${subtotal.toFixed(2)}</span>
            </div>
            <p className="mt-1 text-xs text-[var(--color-text-muted)]">
              Plastic-free studio packaging included with every order.
            </p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={onClearBasket}
                className="rounded-lg border border-[var(--color-border)] px-3.5 py-2.5 text-xs font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={handleCheckout}
                className="flex-1 rounded-lg bg-[#F4A261] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#e08b45]"
              >
                Complete Reservation
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
