import { HomeHero } from "@/features/home/components/home-hero";
import { ProcessSteps } from "@/features/home/components/process-steps";
import { FeaturedMenu } from "@/features/menu/components/featured-menu";
import { ProductCarousel } from "@/features/menu/components/product-carousel";

export function HomeView() {
  return (
    <div className="relative flex flex-col">
      <HomeHero />
      <ProductCarousel />
      <FeaturedMenu />
      <ProcessSteps />

      {/* Newsletter / CTA Section - Extracted for consistency */}
      <section className="py-32 bg-zinc-50 dark:bg-zinc-950/20">
        <div className="container mx-auto px-6">
          <div className="relative rounded-[3.5rem] p-12 md:p-24 overflow-hidden bg-emerald-600 text-white shadow-3xl flex flex-col items-center text-center">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent)]" />
            <div className="absolute inset-0 bg-emerald-700/50 mix-blend-overlay" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <span className="inline-block bg-white/20 text-white px-6 py-2 rounded-full border border-white/30 text-xs font-black tracking-[0.2em] uppercase mb-10">
                Join our community
              </span>
              <h2 className="text-4xl md:text-7xl font-black mb-8 tracking-tighter leading-[0.85]">
                Taste the{" "}
                <span className="text-zinc-900 group-hover:text-white transition-colors">
                  Future
                </span>
              </h2>
              <p className="text-emerald-50/70 text-xl mb-14 leading-relaxed font-medium">
                Subscribe to our newsletter for exclusive updates, early access
                to new meal drops, and special member-only perks.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg mx-auto">
                <input
                  type="email"
                  placeholder="name@email.com"
                  className="flex-1 bg-white/10 border border-white/20 rounded-[1.5rem] px-8 py-5 focus:outline-none focus:ring-4 focus:ring-white/20 placeholder:text-white/40 backdrop-blur-md font-bold text-lg"
                />
                <button
                  type="button"
                  className="bg-white text-emerald-700 px-10 py-5 rounded-[1.5rem] font-black text-lg hover:bg-zinc-100 transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-2 group"
                >
                  Join Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
