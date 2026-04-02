"use client";

import { FeaturedMenu } from "../sections/featured-menu";
import { HomeHero } from "../sections/home-hero";
import { ProcessSteps } from "../sections/process-steps";

export function HomeView() {
  return (
    <div className="flex flex-col">
      <HomeHero />
      <FeaturedMenu />
      <ProcessSteps />

      {/* Newsletter / CTA Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="relative rounded-[3rem] p-12 md:p-20 overflow-hidden bg-emerald-600 text-white shadow-2xl flex flex-col items-center text-center">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent)]" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight leading-tight">
                加入智能美食社区，开启味蕾新纪元
              </h2>
              <p className="text-emerald-100/80 text-lg mb-10 leading-relaxed">
                订阅我们的邮件动态，获取新品上市提醒、独家优惠券以及更多关于智慧城市新生活的精彩内容。
              </p>
              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="您的电子邮箱"
                  className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-white/40 placeholder:text-white/40"
                />
                <button
                  type="button"
                  className="bg-white text-emerald-700 px-8 py-4 rounded-2xl font-bold hover:bg-zinc-100 transition-colors shadow-lg active:scale-95"
                >
                  订阅
                </button>
              </div>
              <p className="mt-6 text-xs text-emerald-100/40">
                点击订阅即表示您同意我们的《隐私政策》和《服务条款》。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
