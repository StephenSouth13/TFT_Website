import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, ArrowLeft, Share2 } from "lucide-react"
import Link from "next/link"

export default function Set13MetaUpdatePage() {
  const relatedArticles = [
    {
      title: "TFT Summer Cup 2025: Đăng ký mở từ hôm nay",
      excerpt: "Giải đấu lớn nhất mùa hè với tổng giải thưởng 10,000 RP",
      slug: "tft-summer-cup-2025",
      category: "Giải đấu",
      readTime: "3 phút",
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
              <Badge variant="secondary">Meta Update</Badge>
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 mr-1" />
                14/8/2025
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Clock className="h-4 w-4 mr-1" />5 phút đọc
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Set 13 Meta Update: Những thay đổi lớn trong <span className="text-tft-gold">patch mới</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8">
              Phân tích chi tiết về những champion và trait được buff/nerf trong patch 14.15, cùng với dự đoán meta mới.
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
            <img src="/news-set13-arcane.png" alt="Set 13 Meta Update" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Article Content */}
        <div className="container px-4 mx-auto max-w-4xl">
          <article className="prose prose-lg max-w-none prose-invert">
            <h2 className="text-2xl font-bold text-tft-cyan mb-4">Những thay đổi quan trọng trong Patch 14.15</h2>

            <p className="text-muted-foreground mb-6">
              Patch 14.15 đã mang đến những thay đổi đáng kể cho meta TFT Set 13, với việc điều chỉnh sức mạnh của nhiều
              champion và trait. Hãy cùng phân tích chi tiết những thay đổi này và tác động của chúng đến meta hiện tại.
            </p>

            <h3 className="text-xl font-semibold text-tft-gold mb-3">Champions được Buff</h3>

            <div className="bg-muted/50 p-6 rounded-lg mb-6">
              <h4 className="font-semibold mb-3">Jinx (4-cost)</h4>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Damage tăng từ 180/270/405 lên 200/300/450</li>
                <li>Mana cost giảm từ 80 xuống 70</li>
                <li>Tác động: Jinx trở thành carry mạnh hơn trong đội hình Rebel và Sniper</li>
              </ul>
            </div>

            <div className="bg-muted/50 p-6 rounded-lg mb-6">
              <h4 className="font-semibold mb-3">Vi (3-cost)</h4>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Health tăng từ 800/1440/2592 lên 850/1530/2754</li>
                <li>Armor và MR tăng 5 điểm ở mọi cấp độ</li>
                <li>Tác động: Vi trở thành frontline đáng tin cậy hơn cho đội hình Enforcer</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-tft-gold mb-3">Champions bị Nerf</h3>

            <div className="bg-red-950/30 p-6 rounded-lg mb-6">
              <h4 className="font-semibold mb-3">Warwick (5-cost)</h4>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Damage giảm từ 300/450/1350 xuống 280/420/1260</li>
                <li>Healing giảm 10% ở mọi cấp độ</li>
                <li>Tác động: Warwick vẫn mạnh nhưng không còn quá dominant</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-tft-cyan mb-3">Trait Changes</h3>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-muted/50 p-6 rounded-lg">
                <h4 className="font-semibold text-green-400 mb-3">Rebel (Buff)</h4>
                <p className="text-sm text-muted-foreground">
                  Damage bonus tăng từ 12%/20%/35% lên 15%/25%/40%. Rebel compositions trở nên viable hơn trong meta
                  mới.
                </p>
              </div>

              <div className="bg-red-950/30 p-6 rounded-lg">
                <h4 className="font-semibold text-red-400 mb-3">Chemtech (Nerf)</h4>
                <p className="text-sm text-muted-foreground">
                  Damage reduction giảm từ 8%/15%/25% xuống 6%/12%/20%. Chemtech vẫn mạnh nhưng cần positioning tốt hơn.
                </p>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-tft-gold mb-3">Dự đoán Meta mới</h3>

            <p className="text-muted-foreground mb-4">Với những thay đổi này, chúng ta có thể kỳ vọng thấy:</p>

            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-6">
              <li>
                <strong>Jinx Rebel</strong> trở thành một trong những đội hình mạnh nhất
              </li>
              <li>
                <strong>Vi Enforcer</strong> có thể comeback như một flex pick tốt
              </li>
              <li>
                <strong>Warwick reroll</strong> vẫn viable nhưng không còn quá oppressive
              </li>
              <li>
                <strong>Chemtech</strong> cần positioning và itemization tốt hơn
              </li>
            </ul>

            <div className="bg-gradient-to-r from-tft-cyan/20 to-tft-gold/20 p-6 rounded-lg mb-8">
              <h4 className="font-semibold mb-3">💡 Lời khuyên từ chuyên gia</h4>
              <p className="text-sm text-muted-foreground">
                "Patch này tạo ra sự cân bằng tốt hơn giữa các đội hình. Hãy thử nghiệm với Jinx Rebel và đừng quên rằng
                positioning vẫn là yếu tố quan trọng nhất để thành công trong TFT." - <em>Challenger Player</em>
              </p>
            </div>

            <h3 className="text-xl font-semibold text-tft-cyan mb-3">Kết luận</h3>

            <p className="text-muted-foreground">
              Patch 14.15 mang đến một meta cân bằng và đa dạng hơn. Việc buff Jinx và Vi tạo ra những lựa chọn mới thú
              vị, trong khi nerf Warwick giúp giảm bớt sự thống trị của champion này. Hãy thử nghiệm các đội hình mới và
              thích nghi với meta để leo rank hiệu quả!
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
