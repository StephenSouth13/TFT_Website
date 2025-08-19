import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Users, Trophy, Zap } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-background/50">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tft-cyan-glow),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tft-gold-glow),transparent_50%)]" />

      <div className="container relative z-10 px-4 py-24 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge className="bg-tft-cyan/20 text-tft-cyan border-tft-cyan/30 hover:bg-tft-cyan/30">
                🔥 Set 13 Meta mới nhất
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Level Up Your Game với <span className="text-tft-gold">TFT Arena Hub</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Track the meta, build your dream team, và connect với fellow tacticians. Nơi hội tụ của những chiến lược
                gia Đấu Trường Chân Lý hàng đầu.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-tft-cyan hover:bg-tft-cyan/80 text-black font-semibold text-lg px-8 py-6 glow-cyan"
              >
                Join the Community
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-tft-gold text-tft-gold hover:bg-tft-gold hover:text-black font-semibold text-lg px-8 py-6 bg-transparent"
              >
                Xem Meta Tracker
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-tft-cyan">50K+</div>
                <div className="text-sm text-muted-foreground">Người chơi</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-tft-gold">1M+</div>
                <div className="text-sm text-muted-foreground">Đội hình</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-tft-cyan">24/7</div>
                <div className="text-sm text-muted-foreground">Cập nhật</div>
              </div>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className="bg-card/50 border-tft-cyan/20 hover:border-tft-cyan/40 transition-all duration-300 hover:glow-cyan">
              <CardContent className="p-6">
                <TrendingUp className="h-12 w-12 text-tft-cyan mb-4" />
                <h3 className="text-lg font-semibold mb-2">Meta Tracker</h3>
                <p className="text-sm text-muted-foreground">
                  Cập nhật real-time các đội hình meta mạnh nhất, tỉ lệ thắng và độ phổ biến.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-tft-gold/20 hover:border-tft-gold/40 transition-all duration-300 hover:glow-gold">
              <CardContent className="p-6">
                <Zap className="h-12 w-12 text-tft-gold mb-4" />
                <h3 className="text-lg font-semibold mb-2">Team Builder</h3>
                <p className="text-sm text-muted-foreground">
                  Công cụ xây dựng đội hình thông minh với tính toán sát thương và synergy.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-tft-cyan/20 hover:border-tft-cyan/40 transition-all duration-300 hover:glow-cyan">
              <CardContent className="p-6">
                <Trophy className="h-12 w-12 text-tft-cyan mb-4" />
                <h3 className="text-lg font-semibold mb-2">Giải đấu</h3>
                <p className="text-sm text-muted-foreground">
                  Tham gia các giải đấu hàng tuần với giải thưởng hấp dẫn và danh hiệu.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-tft-gold/20 hover:border-tft-gold/40 transition-all duration-300 hover:glow-gold">
              <CardContent className="p-6">
                <Users className="h-12 w-12 text-tft-gold mb-4" />
                <h3 className="text-lg font-semibold mb-2">Cộng đồng</h3>
                <p className="text-sm text-muted-foreground">
                  Kết nối với cao thủ, chia sẻ chiến thuật và học hỏi từ community.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
