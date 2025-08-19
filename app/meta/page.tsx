import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MetaTracker } from "@/components/meta/meta-tracker"
import { FilterSystem } from "@/components/meta/filter-system"
import { TeamCompositions } from "@/components/meta/team-compositions"
import { GuideSection } from "@/components/meta/guide-section"

export default function MetaPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-8">
        <div className="relative bg-gradient-to-br from-background via-background/95 to-tft-cyan/5 py-16 mb-8">
          <div className="container px-4 mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Meta Tracker & <span className="text-tft-gold">Hướng dẫn đội hình</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-6">
                  Theo dõi real-time các đội hình meta mạnh nhất và học hỏi từ những chiến thuật đỉnh cao từ các pro
                  player hàng đầu thế giới
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="bg-tft-cyan/10 border border-tft-cyan/20 rounded-lg p-4">
                    <div className="text-2xl font-bold text-tft-cyan">150+</div>
                    <div className="text-sm text-muted-foreground">Đội hình Meta</div>
                  </div>
                  <div className="bg-tft-gold/10 border border-tft-gold/20 rounded-lg p-4">
                    <div className="text-2xl font-bold text-tft-gold">50K+</div>
                    <div className="text-sm text-muted-foreground">Trận đấu phân tích</div>
                  </div>
                  <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                    <div className="text-2xl font-bold text-green-500">95%</div>
                    <div className="text-sm text-muted-foreground">Độ chính xác</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/meta-analysis-dashboard.png"
                  alt="TFT Meta Analysis Dashboard"
                  className="rounded-lg shadow-2xl border border-tft-cyan/20"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-tft-cyan/20 to-transparent rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="container px-4 mx-auto">
          <FilterSystem />
          <MetaTracker />
          <TeamCompositions />
          <GuideSection />
        </div>
      </main>
      <Footer />
    </div>
  )
}
