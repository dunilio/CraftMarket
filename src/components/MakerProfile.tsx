import Image from "next/image";
import { FEATURED_MAKER } from "@/data/products";

interface MakerProfileProps {
  onExploreEcoGoods: () => void;
}

export default function MakerProfile({ onExploreEcoGoods }: MakerProfileProps) {
  return (
    <section
      id="maker"
      aria-labelledby="maker-heading"
      className="border-y border-[var(--color-border)] bg-[var(--color-surface-alt)]"
    >
      <div className="craft-section grid items-center gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border-2 border-[#2A9D8F]/35 bg-[var(--color-surface)] shadow-md">
            <Image
              src={FEATURED_MAKER.avatarUrl}
              alt={FEATURED_MAKER.avatarAlt}
              width={384}
              height={384}
              sizes="(max-width: 384px) 100vw, 384px"
              className="aspect-square w-full object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2A9D8F] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-white">
            <span aria-hidden="true">🌱</span> Eco-Activist &amp; Featured Maker
          </span>
          <h2
            id="maker-heading"
            className="mt-2.5 text-2xl font-bold text-[var(--color-text)] sm:text-3xl"
          >
            {FEATURED_MAKER.name} - {FEATURED_MAKER.studio}
          </h2>
          <p className="mt-1 text-sm font-medium text-[#2A9D8F]">
            {FEATURED_MAKER.location} · {FEATURED_MAKER.yearsActive} years of nature-saving craft ·{" "}
            {FEATURED_MAKER.speciality}
          </p>

          <p className="mt-4 text-base leading-relaxed text-[var(--color-text)]">
            {FEATURED_MAKER.bio}
          </p>

          <blockquote className="mt-4 border-l-4 border-[#F4A261] pl-4 italic text-[var(--color-text-muted)]">
            &ldquo;{FEATURED_MAKER.quote}&rdquo;
          </blockquote>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#catalogue"
              onClick={onExploreEcoGoods}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2A9D8F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#218074]"
            >
              Explore Salvaged Woodwork
            </a>
            <a
              href="#benefits"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F4A261] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#e08b45]"
            >
              Our Eco Standards
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
