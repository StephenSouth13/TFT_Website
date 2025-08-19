import { Calendar, TrendingUp, Users } from "lucide-react"
import Image from "next/image"

export function NewsHero() {
  return (
    <section className="relative py-20 px-4 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-slate-950 to-amber-500/10" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-500/30 mb-6">
              <TrendingUp className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-400 text-sm font-medium">Cập nhật liên tục</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-amber-400 bg-clip-text text-transparent">
                Tin tức & Cập nhật
              </span>
            </h1>

            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Theo dõi những tin tức mới nhất về TFT, patch notes chi tiết, và cập nhật từ đội ngũ phát triển. Luôn cập
              nhật meta mới nhất!
            </p>

            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-cyan-400" />
                <span className="text-slate-300">Cập nhật hàng ngày</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-400" />
                <span className="text-slate-300">50K+ độc giả</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
              <Image src="/news-hero-tft.png" alt="TFT News Hero" width={600} height={400} className="w-full h-auto" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
            </div>

            {/* Floating stats */}
            <div className="absolute -bottom-6 -left-6 bg-slate-900/90 backdrop-blur-sm border border-slate-700 rounded-xl p-4">
              <div className="text-2xl font-bold text-cyan-400">Set 13</div>
              <div className="text-sm text-slate-400">Into the Arcane</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
