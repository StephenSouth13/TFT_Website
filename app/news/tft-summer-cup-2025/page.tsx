import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, ArrowLeft, Share2, Trophy, Users, Gift } from "lucide-react"
import Link from "next/link"

export default function TFTSummerCupPage() {
  const relatedArticles = [
    {
      title: "Set 13 Meta Update: Những thay đổi lớn trong patch mới",
      excerpt: "Phân tích chi tiết về những champion và trait được buff/nerf",
      slug: "set-13-meta-update",
      category: "Meta Update",
      readTime: "5 phút",
    },
    {
      title: "Hướng dẫn: Cách leo rank hiệu quả với đội hình Reroll",
      excerpt: "Chiến thuật chi tiết về các đội hình reroll mạnh nhất",
      slug: "huong-dan-reroll-rank",
      category: "Hướng dẫn",
      readTime: "8 phút",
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
              <Badge variant="secondary">Giải đấu</Badge>
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 mr-1" />
                13/8/2025
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Clock className="h-4 w-4 mr-1" />3 phút đọc
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              TFT Summer Cup 2025: <span className="text-tft-gold">Đăng ký mở từ hôm nay</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8">
              Giải đấu lớn nhất mùa hè với tổng giải thưởng 10,000 RP và skin Huyền Thoại độc quyền.
            </p>

            <div className="flex items-center gap-4">
              <Button className="bg-tft-gold text-black hover:bg-tft-gold/90">Đăng ký ngay</Button>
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
            <img src="/tournament-summer-cup.png" alt="TFT Summer Cup 2025" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Tournament Info Cards */}
        <div className="container px-4 mx-auto max-w-4xl mb-12">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-tft-gold/20 to-tft-gold/5 border-tft-gold/30">
              <CardContent className="p-6 text-center">
                <Trophy className="h-8 w-8 text-tft-gold mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Tổng giải thưởng</h3>
                <p className="text-2xl font-bold text-tft-gold">10,000 RP</p>
                <p className="text-sm text-muted-foreground">+ Skin Huyền Thoại</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-tft-cyan/20 to-tft-cyan/5 border-tft-cyan/30">
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-tft-cyan mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Số lượng tham gia</h3>
                <p className="text-2xl font-bold text-tft-cyan">512 người</p>
                <p className="text-sm text-muted-foreground">Giới hạn đăng ký</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-500/20 to-purple-500/5 border-purple-500/30">
              <CardContent className="p-6 text-center">
                <Gift className="h-8 w-8 text-purple-400 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Phần thưởng đặc biệt</h3>
                <p className="text-2xl font-bold text-purple-400">Exclusive</p>
                <p className="text-sm text-muted-foreground">Skin & Icon</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Article Content */}
        <div className="container px-4 mx-auto max-w-4xl">
          <article className="prose prose-lg max-w-none prose-invert">
            <h2 className="text-2xl font-bold text-tft-cyan mb-4">Giải đấu TFT lớn nhất mùa hè 2025</h2>

            <p className="text-muted-foreground mb-6">
              TFT Arena Hub tự hào công bố giải đấu TFT Summer Cup 2025 - sự kiện esports lớn nhất trong năm dành cho
              cộng đồng Teamfight Tactics Việt Nam. Với tổng giải thưởng lên đến 10,000 RP cùng những phần thưởng độc
              quyền, đây là cơ hội tuyệt vời để các cao thủ TFT thể hiện kỹ năng.
            </p>

            <h3 className="text-xl font-semibold text-tft-gold mb-3">Thông tin chi tiết giải đấu</h3>

            <div className="bg-muted/50 p-6 rounded-lg mb-6">
              <h4 className="font-semibold mb-3">📅 Lịch trình</h4>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>
                  <strong>Đăng ký:</strong> 13/8/2025 - 25/8/2025
                </li>
                <li>
                  <strong>Vòng loại:</strong> 26/8/2025 - 1/9/2025
                </li>
                <li>
                  <strong>Vòng bán kết:</strong> 7/9/2025 - 8/9/2025
                </li>
                <li>
                  <strong>Chung kết:</strong> 15/9/2025 (19:00 GMT+7)
                </li>
              </ul>
            </div>

            <div className="bg-muted/50 p-6 rounded-lg mb-6">
              <h4 className="font-semibold mb-3">🏆 Cơ cấu giải thưởng</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gradient-to-r from-tft-gold/20 to-transparent rounded">
                  <span className="font-semibold">🥇 Vô địch</span>
                  <span className="text-tft-gold font-bold">5,000 RP + Skin Huyền Thoại</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gradient-to-r from-gray-400/20 to-transparent rounded">
                  <span className="font-semibold">🥈 Á quân</span>
                  <span className="text-gray-300 font-bold">3,000 RP + Skin Epic</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gradient-to-r from-orange-600/20 to-transparent rounded">
                  <span className="font-semibold">🥉 Hạng 3</span>
                  <span className="text-orange-400 font-bold">2,000 RP + Icon độc quyền</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/30 rounded">
                  <span>Top 4-8</span>
                  <span className="text-muted-foreground">500 RP + Border đặc biệt</span>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-tft-cyan mb-3">Điều kiện tham gia</h3>

            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-6">
              <li>
                Rank tối thiểu: <strong>Diamond IV</strong> trở lên
              </li>
              <li>Tài khoản Riot Games đã xác thực</li>
              <li>Cư trú tại Việt Nam hoặc khu vực Đông Nam Á</li>
              <li>Tuân thủ quy tắc fair play và không sử dụng phần mềm gian lận</li>
              <li>Tham gia đầy đủ các vòng đấu theo lịch trình</li>
            </ul>

            <h3 className="text-xl font-semibold text-tft-gold mb-3">Cách thức đăng ký</h3>

            <div className="bg-gradient-to-r from-tft-cyan/20 to-tft-gold/20 p-6 rounded-lg mb-6">
              <ol className="list-decimal list-inside space-y-3 text-muted-foreground">
                <li>
                  Truy cập trang{" "}
                  <Link href="/events" className="text-tft-cyan hover:underline">
                    Sự kiện & Giải đấu
                  </Link>
                </li>
                <li>Click vào "TFT Summer Cup 2025" và chọn "Đăng ký tham gia"</li>
                <li>Điền thông tin cá nhân và Riot ID</li>
                <li>Upload screenshot rank hiện tại (Diamond IV+)</li>
                <li>Xác nhận email và hoàn tất đăng ký</li>
              </ol>
            </div>

            <h3 className="text-xl font-semibold text-tft-cyan mb-3">Format thi đấu</h3>

            <p className="text-muted-foreground mb-4">
              Giải đấu sử dụng format <strong>Swiss System</strong> cho vòng loại và <strong>Single Elimination</strong>
              cho vòng knock-out:
            </p>

            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-6">
              <li>
                <strong>Vòng loại:</strong> 7 rounds Swiss, mỗi round 1 game TFT
              </li>
              <li>
                <strong>Top 32:</strong> Vào vòng knock-out
              </li>
              <li>
                <strong>Bán kết & Chung kết:</strong> Best of 3 games
              </li>
              <li>
                <strong>Patch:</strong> 14.15 (Set 13 hiện tại)
              </li>
            </ul>

            <div className="bg-gradient-to-r from-red-500/20 to-orange-500/20 p-6 rounded-lg mb-8">
              <h4 className="font-semibold mb-3">⚠️ Lưu ý quan trọng</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Số lượng đăng ký giới hạn 512 người, đăng ký sớm để đảm bảo suất</li>
                <li>• Tất cả trận đấu sẽ được stream trực tiếp trên kênh chính thức</li>
                <li>• Vi phạm quy tắc sẽ bị loại khỏi giải đấu</li>
                <li>• Giải thưởng sẽ được trao trong vòng 7 ngày sau khi kết thúc</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-tft-gold mb-3">Kết luận</h3>

            <p className="text-muted-foreground">
              TFT Summer Cup 2025 hứa hẹn sẽ là sự kiện esports đáng nhớ nhất trong năm cho cộng đồng TFT Việt Nam. Đây
              là cơ hội tuyệt vời để thể hiện kỹ năng, gặp gỡ các cao thủ khác và giành được những phần thưởng giá trị.
              Hãy đăng ký ngay hôm nay để không bỏ lỡ cơ hội tham gia giải đấu lớn nhất mùa hè!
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
