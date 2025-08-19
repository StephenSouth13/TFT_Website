import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { FeaturedTournaments } from "@/components/events/featured-tournaments"
import { TournamentList } from "@/components/events/tournament-list"
import { Leaderboard } from "@/components/events/leaderboard"
import { RewardsSection } from "@/components/events/rewards-section"

export default function EventsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <div className="relative bg-gradient-to-br from-background via-background/95 to-red-500/5 py-20">
          <div className="container px-4 mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                  Sự kiện & <span className="text-red-500">Giải đấu</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-8">
                  Tham gia các giải đấu TFT hấp dẫn với tổng giải thưởng lên đến 50M+ VND và cơ hội trở thành champion
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-red-500">24/7</div>
                    <div className="text-sm text-muted-foreground">Giải đấu</div>
                  </div>
                  <div className="bg-tft-gold/10 border border-tft-gold/20 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-tft-gold">50M+</div>
                    <div className="text-sm text-muted-foreground">VND Giải thưởng</div>
                  </div>
                  <div className="bg-tft-cyan/10 border border-tft-cyan/20 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-tft-cyan">10K+</div>
                    <div className="text-sm text-muted-foreground">Người chơi</div>
                  </div>
                  <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-green-500">100+</div>
                    <div className="text-sm text-muted-foreground">Giải thưởng</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/tournament-championship.png"
                  alt="TFT Tournament Championship"
                  className="rounded-lg shadow-2xl border border-red-500/20"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-500/20 to-transparent rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="container px-4 mx-auto">
          <FeaturedTournaments />
          <TournamentList />
          <Leaderboard />
          <RewardsSection />
        </div>
      </main>
      <Footer />
    </div>
  )
}
