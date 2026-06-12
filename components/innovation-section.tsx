"use client"

export function InnovationSection({ onComplete }: { onComplete?: () => void }) {
  return (
    <section
      className="reel-stage flex min-h-dvh items-start md:items-center"
      style={{ backgroundColor: "transparent" }}
    >
      <div className="reel-stage-inner reel-stage-inner--split w-full">
        <div aria-hidden className="min-h-0 md:min-h-dvh" />

        <div className="reel-stage-copy lg:ml-10 reel-stage-copy--start max-w-2xl relative z-1000 min-h-dvh pt-28 md:min-h-0 md:pt-[var(--space-8)]">
          {/* Mobile: tagline + headline pinned to the top of the stage */}
          <div className="w-full">
            <p
              className="gs-scene-3-sub text-gray-100 2xl:mb-8 mb-4 font-playfair 2xl:text-[20px] xl:text-[18px] text-[16px] font-medium uppercase leading-[1.36] tracking-[0.11em]"
            >
              Our Value
            </p>
            <h2
              className="gs-scene-3-title gs-dynamic-text 2xl:mb-8 mb-4 font-inter !text-white 2xl:text-[clamp(56px,4.2vw,72px)] xl:text-[56px] lg:text-[48px] text-[32px] font-bold uppercase leading-[1.2] tracking-[-0.04em]"
            >
              Commitment to Excellence
            </h2>
          </div>

          {/* Mobile-only spacer: keeps the center of the screen clear so the
              3D model animation owns the middle of the stage. Collapses on
              md+ where the desktop split layout takes over. */}
          <div aria-hidden className="flex-1 md:hidden" />

          {/* Mobile: paragraph + CTA anchored to the bottom of the stage */}
          <div className="w-full">
            <p
              className="gs-scene-3-p text-gray-200 mb-6 md:mb-8 2xl:mb-16 max-w-[40ch] font-inter 2xl:text-[20px] xl:text-[18px] text-[16px] font-medium leading-[1.5] tracking-[0.02em]"
              style={{ color: "#d0c4b7" }}
            >
              To stand out, we provide lenses that define standards,
              for those who demand nothing but excellence
            </p>
            <button
              type="button"
              className="gs-scene-3-btn w-full cursor-pointer relative z-50 pointer-events-auto font-inter text-[18px] md:text-[20px] font-normal uppercase leading-none tracking-normal transition-transform duration-200 hover:scale-105"
              style={{
                backgroundColor: "#ffffff",
                color: "#000000",
                border: "none",
                padding: "16px 32px",
                cursor: "pointer",
              }}
              onClick={() => onComplete?.()}
            >
              Start Experience
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
