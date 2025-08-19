import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Trophy, Calendar, Users, Gift } from "lucide-react"

export function EventsHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-background/50 py-24">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tft-gold-glow),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tft-cyan-glow),transparent_50%)]" />

      <div className="container relative z-10 px-4 mx-auto">
        <div className="text-center mb-16">
          <Badge className="bg-tft-gold/20 text-tft-gold border-tft-gold/30 hover:bg-tft-gold/30 mb-4">
            🏆 TFT Summer Cup 2025 đang diễn ra
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Sự kiện & <span className="text-tft-gold">Giải đấu</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Tham gia các giải đấu hàng tuần, sự kiện đặc biệt và tranh tài với những chiến lược gia hàng đầu để giành
            giải thưởng hấp dẫn
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-tft-gold hover:bg-tft-gold/80 text-black font-semibold text-lg px-8 py-6 glow-gold"
            >
              <Trophy className="h-5 w-5 mr-2" />
              Đăng ký giải đấu
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-tft-cyan text-tft-cyan hover:bg-tft-cyan/10 font-semibold text-lg px-8 py-6 bg-transparent"
            >
              <Calendar className="h-5 w-5 mr-2" />
              Xem lịch sự kiện
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card className="bg-card/50 border-tft-gold/20 hover:border-tft-gold/40 transition-all duration-300">
            <CardContent className="p-6 text-center">
              <Trophy className="h-12 w-12 text-tft-gold mx-auto mb-4" />
              <div className="text-2xl font-bold text-tft-gold mb-2">24</div>
              <div className="text-sm text-muted-foreground">Giải đấu tháng này</div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-tft-cyan/20 hover:border-tft-cyan/40 transition-all duration-300">
            <CardContent className="p-6 text-center">
              <Users className="h-12 w-12 text-tft-cyan mx-auto mb-4" />
              <div className="text-2xl font-bold text-tft-cyan mb-2">2,847</div>
              <div className="text-sm text-muted-foreground">Người tham gia</div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-tft-gold/20 hover:border-tft-gold/40 transition-all duration-300">
            <CardContent className="p-6 text-center">
              <Gift className="h-12 w-12 text-tft-gold mx-auto mb-4" />
              <div className="text-2xl font-bold text-tft-gold mb-2">50K</div>
              <div className="text-sm text-muted-foreground">RP tổng giải thưởng</div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-tft-cyan/20 hover:border-tft-cyan/40 transition-all duration-300">
            <CardContent className="p-6 text-center">
              <Calendar className="h-12 w-12 text-tft-cyan mx-auto mb-4" />
              <div className="text-2xl font-bold text-tft-cyan mb-2">7</div>
              <div className="text-sm text-muted-foreground">Ngày còn lại</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
