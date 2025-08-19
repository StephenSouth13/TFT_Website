import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ToolsOverview } from "@/components/tools/tools-overview"
import { TeamBuilder } from "@/components/tools/team-builder"
import { ItemCalculator } from "@/components/tools/item-calculator"
import { EconomySimulator } from "@/components/tools/economy-simulator"

export default function ToolsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-8">
        <div className="relative bg-gradient-to-br from-background via-background/95 to-tft-gold/5 py-16 mb-8">
          <div className="container px-4 mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Công cụ <span className="text-tft-gold">TFT Pro</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-6">
                  Bộ công cụ chuyên nghiệp giúp bạn xây dựng đội hình, tính toán items và quản lý economy hiệu quả như
                  các pro player hàng đầu
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="bg-tft-gold/10 border border-tft-gold/20 rounded-lg p-4">
                    <div className="text-2xl font-bold text-tft-gold">4</div>
                    <div className="text-sm text-muted-foreground">Công cụ Pro</div>
                  </div>
                  <div className="bg-tft-cyan/10 border border-tft-cyan/20 rounded-lg p-4">
                    <div className="text-2xl font-bold text-tft-cyan">100K+</div>
                    <div className="text-sm text-muted-foreground">Người dùng</div>
                  </div>
                  <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                    <div className="text-2xl font-bold text-green-500">24/7</div>
                    <div className="text-sm text-muted-foreground">Hỗ trợ</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/team-builder-interface.png"
                  alt="TFT Team Builder Interface"
                  className="rounded-lg shadow-2xl border border-tft-gold/20"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-tft-gold/20 to-transparent rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="container px-4 mx-auto">
          <ToolsOverview />
          <TeamBuilder />
          <ItemCalculator />
          <EconomySimulator />
        </div>
      </main>
      <Footer />
    </div>
  )
}
