import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"

const newsItems = [
  {
    id: 1,
    title: "Set 13 Meta Update: Những thay đổi lớn trong patch mới",
    excerpt:
      "Phân tích chi tiết về những champion và trait được buff/nerf trong patch 14.15, cùng với dự đoán meta mới.",
    category: "Meta Update",
    date: "2025-08-14",
    readTime: "5 phút",
    image: "/tft-set-13-battle.png",
    slug: "set-13-meta-update", // thêm slug để link đến trang chi tiết
  },
  {
    id: 2,
    title: "TFT Summer Cup 2025: Đăng ký mở từ hôm nay",
    excerpt: "Giải đấu lớn nhất mùa hè với tổng giải thưởng 10,000 RP và skin Huyền Thoại độc quyền.",
    category: "Giải đấu",
    date: "2025-08-13",
    readTime: "3 phút",
    image: "/tft-golden-cup.png",
    slug: "tft-summer-cup-2025", // thêm slug để link đến trang chi tiết
  },
  {
    id: 3,
    title: "Hướng dẫn: Cách leo rank hiệu quả với đội hình Reroll",
    excerpt: "Chiến thuật chi tiết về các đội hình reroll mạnh nhất hiện tại và cách optimize economy.",
    category: "Hướng dẫn",
    date: "2025-08-12",
    readTime: "8 phút",
    image: "/tft-positioning-guide.png",
    slug: "huong-dan-reroll-rank", // thêm slug để link đến trang chi tiết
  },
]

export function NewsSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Tin tức & <span className="text-tft-gold">Cập nhật</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Luôn cập nhật những thông tin mới nhất về meta, patch notes và sự kiện TFT
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {newsItems.map((item) => (
            <Card key={item.id} className="group hover:shadow-lg transition-all duration-300 hover:border-tft-cyan/40">
              <div className="aspect-video overflow-hidden rounded-t-lg">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="text-xs">
                    {item.category}
                  </Badge>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    {item.readTime}
                  </div>
                </div>
                <CardTitle className="text-lg leading-tight group-hover:text-tft-cyan transition-colors">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{item.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3 mr-1" />
                    {new Date(item.date).toLocaleDateString("vi-VN")}
                  </div>
                  <Link href={`/news/${item.slug}`}>
                    <Button variant="ghost" size="sm" className="text-tft-cyan hover:text-tft-cyan/80 p-0">
                      Đọc thêm <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/news">
            <Button
              variant="outline"
              className="border-tft-gold text-tft-gold hover:bg-tft-gold hover:text-black bg-transparent"
            >
              Xem tất cả tin tức
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
