import { Clock, Eye, MessageCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"

const newsArticles = [
  {
    id: 1,
    slug: "set-13-into-the-arcane",
    title: "TFT Set 13: Into the Arcane - Tất cả những gì bạn cần biết",
    excerpt:
      "Khám phá Set 13 mới với các tướng Arcane, trait mới và những thay đổi lớn trong gameplay. Cập nhật đầy đủ về meta mới.",
    image: "/news-set13-arcane.png",
    author: "TFT Team",
    publishedAt: "2 giờ trước",
    views: "15.2K",
    comments: 234,
    category: "Patch Notes",
  },
  {
    id: 2,
    slug: "meta-report-week-3",
    title: "Meta Report: Top 5 đội hình mạnh nhất Patch 14.1",
    excerpt:
      "Phân tích chi tiết 5 đội hình có tỷ lệ thắng cao nhất trong meta hiện tại, kèm theo hướng dẫn build và positioning.",
    image: "/news-meta-report.png",
    author: "Meta Analyst",
    publishedAt: "5 giờ trước",
    views: "8.7K",
    comments: 156,
    category: "Meta Analysis",
  },
  {
    id: 3,
    slug: "tournament-winter-championship",
    title: "Hướng dẫn: Cách leo rank hiệu quả trong TFT Set 13",
    excerpt: "Chiến lược leo rank từ Iron đến Challenger với những tips và tricks từ các pro player hàng đầu thế giới.",
    image: "/news-rank-guide.png",
    author: "Pro Coach",
    publishedAt: "1 ngày trước",
    views: "12.4K",
    comments: 89,
    category: "Guide",
  },
  {
    id: 4,
    slug: "patch-14-24-analysis",
    title: "Riot Games công bố lịch thi đấu TFT World Championship 2024",
    excerpt: "Giải đấu TFT lớn nhất năm với tổng giải thưởng 500,000 USD. Đăng ký tham gia từ ngày 15/12.",
    image: "/news-championship.png",
    author: "Esports Team",
    publishedAt: "2 ngày trước",
    views: "25.1K",
    comments: 445,
    category: "Esports",
  },
]

export function LatestNews() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-amber-400 bg-clip-text text-transparent">
              Tin tức mới nhất
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">Cập nhật những thông tin quan trọng nhất về TFT</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {newsArticles.map((article) => (
            <Link key={article.id} href={`/news/${article.slug}`}>
              <Card className="bg-slate-900/50 border-slate-800 hover:border-cyan-500/50 transition-all duration-300 group cursor-pointer">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <Image
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      width={600}
                      height={300}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 rounded-full text-cyan-400 text-sm font-medium">
                        {article.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-slate-400 mb-4 line-clamp-2">{article.excerpt}</p>

                    <div className="flex items-center justify-between text-sm text-slate-500">
                      <div className="flex items-center gap-4">
                        <span>{article.author}</span>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{article.publishedAt}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          <span>{article.views}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageCircle className="w-4 h-4" />
                          <span>{article.comments}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
