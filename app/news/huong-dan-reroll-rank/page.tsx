import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, ArrowLeft, Share2, TrendingUp, Target, Zap } from "lucide-react"
import Link from "next/link"

export default function RerollGuideRankPage() {
  const relatedArticles = [
    {
      title: "Set 13 Meta Update: Những thay đổi lớn trong patch mới",
      excerpt: "Phân tích chi tiết về những champion và trait được buff/nerf",
      slug: "set-13-meta-update",
      category: "Meta Update",
      readTime: "5 phút",
    },
    {
      title: "TFT Summer Cup 2025: Đăng ký mở từ hôm nay",
      excerpt: "Giải đấu lớn nhất mùa hè với tổng giải thưởng 10,000 RP",
      slug: "tft-summer-cup-2025",
      category: "Giải đấu",
      readTime: "3 phút",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-20">
        {/* Article Header */}
        <div className="bg-gradient-to-b from-background to-muted/30 py-16">
          <div className="container px-4 mx-auto max-w-4xl">
            <Link href="/news" className="inline-flex items-center text-tft-cyan hover:text-tft-cyan/80 mb-6">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Quay lại tin tức
            </Link>

            <div className="flex items-center gap-4 mb-6">
              <Badge variant="secondary">Hướng dẫn</Badge>
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 mr-1" />
                12/8/2025
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Clock className="h-4 w-4 mr-1" />8 phút đọc
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Hướng dẫn: Cách leo rank hiệu quả với <span className="text-tft-gold">đội hình Reroll</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8">
              Chiến thuật chi tiết về các đội hình reroll mạnh nhất hiện tại và cách optimize economy để leo rank nhanh
              chóng.
            </p>

            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Chia sẻ
              </Button>
            </div>
          </div>
        </div>

        {/* Article Image */}
        <div className="container px-4 mx-auto max-w-4xl mb-12">
          <div className="aspect-video overflow-hidden rounded-lg">
            <img src="/news-economy-guide.png" alt="Hướng dẫn Reroll Rank" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Key Points Cards */}
        <div className="container px-4 mx-auto max-w-4xl mb-12">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-tft-gold/20 to-tft-gold/5 border-tft-gold/30">
              <CardContent className="p-6 text-center">
                <Target className="h-8 w-8 text-tft-gold mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Tỷ lệ thành công</h3>
                <p className="text-2xl font-bold text-tft-gold">85%</p>
                <p className="text-sm text-muted-foreground">Win rate trung bình</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-tft-cyan/20 to-tft-cyan/5 border-tft-cyan/30">
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 text-tft-cyan mx-auto mb-3" />
                <h3 className="font-semibold mb-2">LP trung bình</h3>
                <p className="text-2xl font-bold text-tft-cyan">+18 LP</p>
                <p className="text-sm text-muted-foreground">Mỗi trận thắng</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-500/20 to-green-500/5 border-green-500/30">
              <CardContent className="p-6 text-center">
                <Zap className="h-8 w-8 text-green-400 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Thời gian leo rank</h3>
                <p className="text-2xl font-bold text-green-400">2-3 tuần</p>
                <p className="text-sm text-muted-foreground">Từ Gold lên Diamond</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Article Content */}
        <div className="container px-4 mx-auto max-w-4xl">
          <article className="prose prose-lg max-w-none prose-invert">
            <h2 className="text-2xl font-bold text-tft-cyan mb-4">Tại sao Reroll lại hiệu quả cho việc leo rank?</h2>

            <p className="text-muted-foreground mb-6">
              Đội hình Reroll là chiến thuật tập trung vào việc nâng cấp các champion cost thấp (1-3 cost) lên 3 sao
              thay vì tìm kiếm champion cost cao. Đây là cách leo rank ổn định và hiệu quả nhất cho người chơi ở mọi
              skill level, đặc biệt phù hợp với meta hiện tại của Set 13.
            </p>

            <h3 className="text-xl font-semibold text-tft-gold mb-3">Top 3 đội hình Reroll mạnh nhất hiện tại</h3>

            <div className="space-y-6 mb-8">
              <div className="bg-muted/50 p-6 rounded-lg">
                <h4 className="font-semibold text-tft-cyan mb-3">1. Jinx Reroll (S-Tier)</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-3">
                      <strong>Core champions:</strong> Jinx 3⭐, Vi 3⭐, Caitlyn 3⭐
                    </p>
                    <p className="text-sm text-muted-foreground mb-3">
                      <strong>Traits:</strong> 6 Rebel, 4 Sniper, 2 Enforcer
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <strong>Items:</strong> Jinx (IE, LW, BT), Vi (Warmog, Bramble, Dragon Claw)
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-green-400 mb-1">✅ Ưu điểm:</p>
                    <ul className="text-xs text-muted-foreground list-disc list-inside mb-2">
                      <li>Damage cực cao từ Jinx 3⭐</li>
                      <li>Frontline tanky với Vi 3⭐</li>
                      <li>Ít contested trong meta hiện tại</li>
                    </ul>
                    <p className="text-sm text-red-400 mb-1">❌ Nhược điểm:</p>
                    <ul className="text-xs text-muted-foreground list-disc list-inside">
                      <li>Cần positioning tốt</li>
                      <li>Yếu trước magic damage</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-muted/50 p-6 rounded-lg">
                <h4 className="font-semibold text-tft-cyan mb-3">2. Warwick Reroll (A-Tier)</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-3">
                      <strong>Core champions:</strong> Warwick 3⭐, Singed 3⭐, Dr. Mundo 3⭐
                    </p>
                    <p className="text-sm text-muted-foreground mb-3">
                      <strong>Traits:</strong> 6 Chemtech, 3 Bruiser, 2 Enforcer
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <strong>Items:</strong> Warwick (BT, Titan, IE), Singed (Warmog, Bramble)
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-green-400 mb-1">✅ Ưu điểm:</p>
                    <ul className="text-xs text-muted-foreground list-disc list-inside mb-2">
                      <li>Tanky và sustain tốt</li>
                      <li>Easy to play</li>
                      <li>Flexible items</li>
                    </ul>
                    <p className="text-sm text-red-400 mb-1">❌ Nhược điểm:</p>
                    <ul className="text-xs text-muted-foreground list-disc list-inside">
                      <li>Bị nerf trong patch mới</li>
                      <li>Highly contested</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-muted/50 p-6 rounded-lg">
                <h4 className="font-semibold text-tft-cyan mb-3">3. Poppy Reroll (B-Tier)</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-3">
                      <strong>Core champions:</strong> Poppy 3⭐, Blitzcrank 3⭐, Camille 3⭐
                    </p>
                    <p className="text-sm text-muted-foreground mb-3">
                      <strong>Traits:</strong> 6 Yordle, 4 Enforcer, 2 Bodyguard
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <strong>Items:</strong> Poppy (Warmog, Bramble, Gargoyle), Blitz (Redemption)
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-green-400 mb-1">✅ Ưu điểm:</p>
                    <ul className="text-xs text-muted-foreground list-disc list-inside mb-2">
                      <li>Rất ít contested</li>
                      <li>Stable top 4</li>
                      <li>Good early game</li>
                    </ul>
                    <p className="text-sm text-red-400 mb-1">❌ Nhược điểm:</p>
                    <ul className="text-xs text-muted-foreground list-disc list-inside">
                      <li>Khó top 1</li>
                      <li>Yếu late game</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-tft-gold mb-3">Economy Management cho Reroll</h3>

            <div className="bg-gradient-to-r from-tft-cyan/20 to-tft-gold/20 p-6 rounded-lg mb-6">
              <h4 className="font-semibold mb-3">📊 Quy tắc vàng cho Economy</h4>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h5 className="font-medium text-tft-cyan mb-2">Early Game (Stage 1-2)</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>Giữ 50+ gold từ level 4</li>
                    <li>Chỉ roll nếu health dưới 30</li>
                    <li>Tìm core champions 2⭐</li>
                    <li>Không level quá sớm</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium text-tft-gold mb-2">Mid Game (Stage 3-4)</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>Level 6 tại 3-2</li>
                    <li>Bắt đầu roll tại 3-5</li>
                    <li>Tìm champions 3⭐</li>
                    <li>Stabilize board</li>
                  </ul>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-tft-cyan mb-3">Chiến thuật Rolling chi tiết</h3>

            <div className="space-y-4 mb-6">
              <div className="bg-muted/50 p-4 rounded-lg">
                <h5 className="font-medium mb-2">🎯 Khi nào nên bắt đầu roll?</h5>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Health dưới 40 HP</li>
                  <li>Có ít nhất 6 copies của core champion</li>
                  <li>Đã đạt level target (thường là 6-7)</li>
                  <li>Có items phù hợp cho carry</li>
                </ul>
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h5 className="font-medium mb-2">💰 Quản lý gold khi rolling</h5>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Roll xuống 10-20 gold (không dưới 10)</li>
                  <li>Ưu tiên 3⭐ carry trước</li>
                  <li>Sau đó 3⭐ tank/support</li>
                  <li>Dừng roll khi stabilize</li>
                </ul>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-tft-gold mb-3">Positioning và Itemization</h3>

            <div className="bg-muted/50 p-6 rounded-lg mb-6">
              <h4 className="font-semibold mb-3">🛡️ Positioning cơ bản</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium text-tft-cyan mb-2">Frontline</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>Đặt tank ở góc để tránh AoE</li>
                    <li>Spread units tránh Jinx rocket</li>
                    <li>Protect carry khỏi assassin</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium text-tft-gold mb-2">Backline</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>Carry ở góc an toàn</li>
                    <li>Support gần carry</li>
                    <li>Flexible positioning theo enemy</li>
                  </ul>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-tft-cyan mb-3">Tips nâng cao để leo rank nhanh</h3>

            <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 p-6 rounded-lg mb-8">
              <h4 className="font-semibold mb-3">🚀 Pro Tips</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>
                  <strong>Scout opponents:</strong> Biết ai đang chơi gì để avoid contest
                </li>
                <li>
                  <strong>Flexible pivot:</strong> Sẵn sàng chuyển đội hình nếu cần
                </li>
                <li>
                  <strong>Item priority:</strong> Ưu tiên items cho carry, không tham lam
                </li>
                <li>
                  <strong>Health management:</strong> Đừng quá tham, top 4 cũng tốt
                </li>
                <li>
                  <strong>Meta awareness:</strong> Cập nhật patch notes và tier list
                </li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-tft-gold mb-3">Kết luận</h3>

            <p className="text-muted-foreground">
              Reroll là chiến thuật leo rank ổn định và hiệu quả nhất trong TFT Set 13. Với việc master các đội hình
              Jinx, Warwick và Poppy reroll, cùng với economy management tốt, bạn có thể dễ dàng leo từ Gold lên Diamond
              trong 2-3 tuần. Hãy nhớ rằng consistency quan trọng hơn việc force top 1 - aim for top 4 và LP sẽ tự nhiên
              tăng!
            </p>
          </article>
        </div>

        {/* Related Articles */}
        <div className="container px-4 mx-auto max-w-4xl mt-16 mb-12">
          <h3 className="text-2xl font-bold mb-8">Bài viết liên quan</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {relatedArticles.map((article, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:border-tft-cyan/40">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="secondary" className="text-xs">
                      {article.category}
                    </Badge>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Clock className="h-3 w-3 mr-1" />
                      {article.readTime}
                    </div>
                  </div>
                  <h4 className="font-semibold mb-2 group-hover:text-tft-cyan transition-colors">{article.title}</h4>
                  <p className="text-sm text-muted-foreground mb-4">{article.excerpt}</p>
                  <Link
                    href={`/news/${article.slug}`}
                    className="text-tft-cyan hover:text-tft-cyan/80 text-sm font-medium"
                  >
                    Đọc thêm →
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
