"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Eye } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface RelatedArticlesProps {
  currentSlug: string
}

const allArticles = [
  {
    slug: "set-13-into-the-arcane",
    title: "Set 13: Into the Arcane - Khám Phá Thế Giới Piltover & Zaun",
    excerpt: "Set 13 đưa người chơi vào thế giới đầy màu sắc của Piltover và Zaun...",
    category: "Set Update",
    date: "2024-12-15",
    views: "15.2K",
    image: "/news-set13-arcane.png",
  },
  {
    slug: "meta-report-week-3",
    title: "Meta Report Tuần 3: Sự Thống Trị Của Jinx Comp",
    excerpt: "Phân tích chi tiết meta tuần 3 với sự thống trị áp đảo của Jinx comp...",
    category: "Meta Analysis",
    date: "2024-12-12",
    views: "8.7K",
    image: "/news-meta-report.png",
  },
  {
    slug: "tournament-winter-championship",
    title: "Giải Đấu Winter Championship 2024: 50M VND Prize Pool",
    excerpt: "Giải đấu lớn nhất năm với tổng giải thưởng 50 triệu VND...",
    category: "Tournament",
    date: "2024-12-10",
    views: "12.3K",
    image: "/tournament-winter-championship.png",
  },
  {
    slug: "patch-14-24-analysis",
    title: "Patch 14.24: Những Thay Đổi Quan Trọng Cần Biết",
    excerpt: "Phân tích chi tiết những thay đổi trong patch 14.24 và tác động đến meta...",
    category: "Patch Notes",
    date: "2024-12-08",
    views: "6.4K",
    image: "/news-patch-notes.png",
  },
  {
    slug: "beginner-guide-2024",
    title: "Hướng Dẫn TFT Cho Người Mới Bắt Đầu 2024",
    excerpt: "Tất cả những gì bạn cần biết để bắt đầu hành trình TFT...",
    category: "Guide",
    date: "2024-12-05",
    views: "18.9K",
    image: "/news-beginner-guide.png",
  },
  {
    slug: "economy-management-tips",
    title: "5 Bí Quyết Quản Lý Kinh Tế Trong TFT",
    excerpt: "Những chiến lược quản lý gold hiệu quả để leo rank nhanh chóng...",
    category: "Strategy",
    date: "2024-12-03",
    views: "11.2K",
    image: "/news-economy-tips.png",
  },
]

export function RelatedArticles({ currentSlug }: RelatedArticlesProps) {
  const relatedArticles = allArticles.filter((article) => article.slug !== currentSlug).slice(0, 3)

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8">Bài Viết Liên Quan</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {relatedArticles.map((article) => (
            <Link key={article.slug} href={`/news/${article.slug}`}>
              <Card className="bg-slate-900/50 border-slate-700 hover:border-cyan-500/50 transition-all duration-300 group cursor-pointer">
                <div className="relative aspect-video overflow-hidden rounded-t-lg">
                  <Image
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <Badge variant="outline" className="border-cyan-500 text-cyan-400 bg-slate-950/80">
                      {article.category}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-slate-400 mb-4 line-clamp-2">{article.excerpt}</p>

                  <div className="flex items-center justify-between text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(article.date).toLocaleDateString("vi-VN")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      <span>{article.views}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
