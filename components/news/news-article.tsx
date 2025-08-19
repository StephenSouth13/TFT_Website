"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, User, Eye, Share2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface NewsArticleProps {
  slug: string
}

// Mock data cho các bài viết
const articles = {
  "set-13-into-the-arcane": {
    title: "Set 13: Into the Arcane - Khám Phá Thế Giới Piltover & Zaun",
    content: `
      <div class="prose prose-invert max-w-none">
        <p class="text-xl text-slate-300 mb-8">Set 13 "Into the Arcane" đưa người chơi vào thế giới đầy màu sắc của Piltover và Zaun, nơi công nghệ và phép thuật giao thoa tạo nên những trận chiến đầy kịch tính.</p>
        
        <h2 class="text-2xl font-bold text-cyan-400 mb-4">Tộc Hệ Mới</h2>
        <div class="grid md:grid-cols-2 gap-6 mb-8">
          <div class="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
            <h3 class="text-xl font-semibold text-yellow-400 mb-3">Enforcer</h3>
            <p class="text-slate-300">Những người thực thi pháp luật của Piltover, mang lại khả năng phòng thủ mạnh mẽ và kiểm soát đối thủ.</p>
          </div>
          <div class="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
            <h3 class="text-xl font-semibold text-purple-400 mb-3">Chem-Baron</h3>
            <p class="text-slate-300">Các ông trùm hóa chất từ Zaun, chuyên về sát thương độc và hiệu ứng debuff.</p>
          </div>
        </div>

        <h2 class="text-2xl font-bold text-cyan-400 mb-4">Tướng Nổi Bật</h2>
        <div class="space-y-6 mb-8">
          <div class="flex gap-4 bg-slate-800/30 p-4 rounded-lg">
            <div class="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold">VI</span>
            </div>
            <div>
              <h4 class="text-lg font-semibold text-cyan-400">Vi - The Piltover Enforcer</h4>
              <p class="text-slate-300">Carry chính của tộc Enforcer với khả năng đột phá và gây sát thương vật lý khủng khiếp.</p>
            </div>
          </div>
          
          <div class="flex gap-4 bg-slate-800/30 p-4 rounded-lg">
            <div class="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold">JX</span>
            </div>
            <div>
              <h4 class="text-lg font-semibold text-purple-400">Jinx - The Loose Cannon</h4>
              <p class="text-slate-300">AD Carry mạnh mẽ với khả năng reset skill và gây sát thương diện rộng.</p>
            </div>
          </div>
        </div>

        <h2 class="text-2xl font-bold text-cyan-400 mb-4">Meta Dự Đoán</h2>
        <div class="bg-gradient-to-r from-slate-800/50 to-slate-700/50 p-6 rounded-lg border border-slate-600 mb-8">
          <h3 class="text-xl font-semibold text-yellow-400 mb-4">Top Tier Comps</h3>
          <ul class="space-y-2 text-slate-300">
            <li>• <strong class="text-cyan-400">6 Enforcer + 2 Sniper:</strong> Comp phòng thủ mạnh với Vi carry</li>
            <li>• <strong class="text-purple-400">4 Chem-Baron + 4 Scrap:</strong> Comp mid-game ổn định</li>
            <li>• <strong class="text-yellow-400">Jinx Reroll:</strong> Fast 8 với Jinx 3 sao làm carry chính</li>
          </ul>
        </div>

        <h2 class="text-2xl font-bold text-cyan-400 mb-4">Lời Kết</h2>
        <p class="text-slate-300 text-lg">Set 13 hứa hẹn mang đến những trải nghiệm hoàn toàn mới với cơ chế độc đáo và meta đa dạng. Hãy chuẩn bị cho những trận chiến kịch tính trong thế giới Arcane!</p>
      </div>
    `,
    author: "TFT Arena Team",
    date: "2024-12-15",
    category: "Set Update",
    readTime: "8 phút đọc",
    views: "15.2K",
    image: "/news-set13-arcane.png",
  },
  "meta-report-week-3": {
    title: "Meta Report Tuần 3: Sự Thống Trị Của Jinx Comp",
    content: `
      <div class="prose prose-invert max-w-none">
        <p class="text-xl text-slate-300 mb-8">Phân tích chi tiết meta tuần 3 với sự thống trị áp đảo của Jinx comp và những thay đổi trong bảng xếp hạng đội hình.</p>
        
        <h2 class="text-2xl font-bold text-cyan-400 mb-4">Top 5 Đội Hình Meta</h2>
        <div class="space-y-4 mb-8">
          <div class="bg-gradient-to-r from-yellow-900/30 to-yellow-800/30 p-4 rounded-lg border border-yellow-600/50">
            <div class="flex justify-between items-center mb-2">
              <h3 class="text-xl font-semibold text-yellow-400">#1 Jinx Reroll</h3>
              <span class="text-yellow-400 font-bold">S+ Tier</span>
            </div>
            <p class="text-slate-300 mb-2">Tỷ lệ thắng: 68% | Tỷ lệ Top 4: 85%</p>
            <p class="text-slate-400">Core: Jinx 3★, Vi, Caitlyn, Jayce</p>
          </div>
          
          <div class="bg-gradient-to-r from-cyan-900/30 to-cyan-800/30 p-4 rounded-lg border border-cyan-600/50">
            <div class="flex justify-between items-center mb-2">
              <h3 class="text-xl font-semibold text-cyan-400">#2 Enforcer Frontline</h3>
              <span class="text-cyan-400 font-bold">S Tier</span>
            </div>
            <p class="text-slate-300 mb-2">Tỷ lệ thắng: 62% | Tỷ lệ Top 4: 78%</p>
            <p class="text-slate-400">Core: Vi 3★, Caitlyn, Jayce, Ambessa</p>
          </div>
        </div>

        <h2 class="text-2xl font-bold text-cyan-400 mb-4">Thống Kê Chi Tiết</h2>
        <div class="grid md:grid-cols-3 gap-6 mb-8">
          <div class="bg-slate-800/50 p-6 rounded-lg text-center">
            <div class="text-3xl font-bold text-yellow-400 mb-2">68%</div>
            <div class="text-slate-300">Tỷ lệ thắng Jinx comp</div>
          </div>
          <div class="bg-slate-800/50 p-6 rounded-lg text-center">
            <div class="text-3xl font-bold text-cyan-400 mb-2">2.8</div>
            <div class="text-slate-300">Placement trung bình</div>
          </div>
          <div class="bg-slate-800/50 p-6 rounded-lg text-center">
            <div class="text-3xl font-bold text-purple-400 mb-2">45%</div>
            <div class="text-slate-300">Pick rate meta comps</div>
          </div>
        </div>

        <h2 class="text-2xl font-bold text-cyan-400 mb-4">Dự Đoán Tuần Tới</h2>
        <p class="text-slate-300 text-lg">Với sự thống trị của Jinx comp, chúng ta có thể kỳ vọng Riot sẽ có những điều chỉnh trong patch sắp tới để cân bằng meta.</p>
      </div>
    `,
    author: "Meta Analyst",
    date: "2024-12-12",
    category: "Meta Analysis",
    readTime: "6 phút đọc",
    views: "8.7K",
    image: "/news-meta-report.png",
  },
  "tournament-winter-championship": {
    title: "Giải Đấu Winter Championship 2024: 50M VND Prize Pool",
    content: `
      <div class="prose prose-invert max-w-none">
        <p class="text-xl text-slate-300 mb-8">Giải đấu lớn nhất năm với tổng giải thưởng 50 triệu VND, quy tụ những cao thủ TFT hàng đầu Việt Nam.</p>
        
        <h2 class="text-2xl font-bold text-cyan-400 mb-4">Thông Tin Giải Đấu</h2>
        <div class="bg-gradient-to-r from-slate-800/50 to-slate-700/50 p-6 rounded-lg border border-slate-600 mb-8">
          <div class="grid md:grid-cols-2 gap-6">
            <div>
              <h3 class="text-lg font-semibold text-yellow-400 mb-2">Thời Gian</h3>
              <p class="text-slate-300">20-22/12/2024</p>
              
              <h3 class="text-lg font-semibold text-yellow-400 mb-2 mt-4">Địa Điểm</h3>
              <p class="text-slate-300">Online + Offline Finals</p>
            </div>
            <div>
              <h3 class="text-lg font-semibold text-yellow-400 mb-2">Giải Thưởng</h3>
              <p class="text-slate-300">50,000,000 VND</p>
              
              <h3 class="text-lg font-semibold text-yellow-400 mb-2 mt-4">Số Lượng</h3>
              <p class="text-slate-300">256 players</p>
            </div>
          </div>
        </div>

        <h2 class="text-2xl font-bold text-cyan-400 mb-4">Cơ Cấu Giải Thưởng</h2>
        <div class="space-y-3 mb-8">
          <div class="flex justify-between items-center bg-gradient-to-r from-yellow-900/30 to-yellow-800/30 p-4 rounded-lg">
            <span class="text-yellow-400 font-semibold">🥇 Vô Địch</span>
            <span class="text-yellow-400 font-bold">20,000,000 VND</span>
          </div>
          <div class="flex justify-between items-center bg-gradient-to-r from-slate-700/30 to-slate-600/30 p-4 rounded-lg">
            <span class="text-slate-300 font-semibold">🥈 Á Quân</span>
            <span class="text-slate-300 font-bold">12,000,000 VND</span>
          </div>
          <div class="flex justify-between items-center bg-gradient-to-r from-orange-900/30 to-orange-800/30 p-4 rounded-lg">
            <span class="text-orange-400 font-semibold">🥉 Hạng Ba</span>
            <span class="text-orange-400 font-bold">8,000,000 VND</span>
          </div>
        </div>

        <h2 class="text-2xl font-bold text-cyan-400 mb-4">Cách Thức Đăng Ký</h2>
        <div class="bg-slate-800/50 p-6 rounded-lg border border-slate-700 mb-8">
          <ol class="list-decimal list-inside space-y-2 text-slate-300">
            <li>Đăng ký tài khoản trên TFT Arena Hub</li>
            <li>Xác minh tài khoản Riot Games</li>
            <li>Đạt rank Platinum trở lên</li>
            <li>Đóng phí tham gia: 100,000 VND</li>
            <li>Hoàn thành form đăng ký trước 18/12/2024</li>
          </ol>
        </div>

        <h2 class="text-2xl font-bold text-cyan-400 mb-4">Lịch Thi Đấu</h2>
        <div class="space-y-4 mb-8">
          <div class="bg-slate-800/30 p-4 rounded-lg">
            <h4 class="font-semibold text-cyan-400">Ngày 1 (20/12): Vòng Loại</h4>
            <p class="text-slate-300">256 → 64 players</p>
          </div>
          <div class="bg-slate-800/30 p-4 rounded-lg">
            <h4 class="font-semibold text-cyan-400">Ngày 2 (21/12): Vòng Knock-out</h4>
            <p class="text-slate-300">64 → 8 players</p>
          </div>
          <div class="bg-slate-800/30 p-4 rounded-lg">
            <h4 class="font-semibold text-cyan-400">Ngày 3 (22/12): Finals</h4>
            <p class="text-slate-300">Top 8 tranh tài offline</p>
          </div>
        </div>
      </div>
    `,
    author: "Tournament Team",
    date: "2024-12-10",
    category: "Tournament",
    readTime: "5 phút đọc",
    views: "12.3K",
    image: "/tournament-winter-championship.png",
  },
}

export function NewsArticle({ slug }: NewsArticleProps) {
  const article = articles[slug as keyof typeof articles]

  if (!article) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-300 mb-4">Bài viết không tồn tại</h1>
          <Link href="/news">
            <Button variant="outline" className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 bg-transparent">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Quay lại tin tức
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <div className="mb-8">
        <Link href="/news">
          <Button variant="outline" className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 bg-transparent">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quay lại tin tức
          </Button>
        </Link>
      </div>

      {/* Article Header */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge variant="outline" className="border-cyan-500 text-cyan-400">
            {article.category}
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">{article.title}</h1>

        <div className="flex flex-wrap items-center gap-6 text-slate-400 mb-8">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span>{article.author}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{new Date(article.date).toLocaleDateString("vi-VN")}</span>
          </div>
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4" />
            <span>{article.views} lượt xem</span>
          </div>
          <div className="text-slate-500">{article.readTime}</div>
        </div>

        {/* Share Button */}
        <div className="flex gap-4 mb-8">
          <Button
            variant="outline"
            size="sm"
            className="border-slate-600 text-slate-400 hover:bg-slate-800 bg-transparent"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Chia sẻ
          </Button>
        </div>
      </div>

      {/* Featured Image */}
      <div className="mb-12">
        <div className="relative aspect-video rounded-lg overflow-hidden">
          <Image src={article.image || "/placeholder.svg"} alt={article.title} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-4xl mx-auto" dangerouslySetInnerHTML={{ __html: article.content }} />
    </div>
  )
}
