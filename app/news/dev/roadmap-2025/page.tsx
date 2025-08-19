import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowLeft, Calendar, User, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"

export default function Roadmap2025Page() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          {/* Back Button */}
          <Link href="/news">
            <Button variant="ghost" className="mb-8 text-slate-400 hover:text-white">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Quay lại tin tức
            </Button>
          </Link>

          {/* Article Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Tag className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-400 text-sm font-medium">Roadmap</span>
              <span className="text-slate-500">•</span>
              <span className="text-amber-400 text-sm font-medium">Future</span>
            </div>

            <h1 className="text-4xl font-bold text-white mb-4">Roadmap 2025: Tương lai của TFT</h1>

            <div className="flex items-center gap-6 text-slate-400 text-sm">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Riot Mortdog - Lead Game Designer</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>10/12/2024</span>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="mb-8">
            <Image
              src="/dev-roadmap-2025.png"
              alt="TFT Roadmap 2025"
              width={800}
              height={400}
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>

          {/* Article Content */}
          <div className="prose prose-invert max-w-none">
            <div className="text-slate-300 leading-relaxed space-y-6">
              <p className="text-xl text-slate-200 font-medium">
                Chào mừng các Tactician! Hôm nay tôi muốn chia sẻ với các bạn về những kế hoạch thú vị mà chúng tôi đang
                chuẩn bị cho TFT trong năm 2025.
              </p>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4">🎯 Ba Set Mới Trong Năm 2025</h2>
              <p>
                Năm 2025 sẽ là một năm đột phá với <strong>3 Set hoàn toàn mới</strong>, mỗi Set sẽ mang đến những trải
                nghiệm gameplay độc đáo:
              </p>

              <Card className="bg-slate-900/50 border-slate-800 my-6">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-cyan-400 mb-3">Set 14 - "Legends of Runeterra" (Q1 2025)</h3>
                  <ul className="space-y-2 text-slate-300">
                    <li>• Khám phá các vùng đất huyền thoại của Runeterra</li>
                    <li>• 15+ trait mới với cơ chế tương tác giữa các vùng</li>
                    <li>• Hệ thống "Regional Synergy" hoàn toàn mới</li>
                    <li>• 70+ champion từ khắp Runeterra</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/50 border-slate-800 my-6">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-amber-400 mb-3">Set 15 - "Cosmic Odyssey" (Q2 2025)</h3>
                  <ul className="space-y-2 text-slate-300">
                    <li>• Cuộc phiêu lưu vũ trụ với Aurelion Sol và các Cosmic entity</li>
                    <li>• Cơ chế "Stellar Evolution" - tướng tiến hóa theo trận đấu</li>
                    <li>• 12 trait vũ trụ với hiệu ứng visual đỉnh cao</li>
                    <li>• Hệ thống "Constellation" thay thế Augment</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/50 border-slate-800 my-6">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-purple-400 mb-3">
                    Set 16 - "Shadow Isles Chronicles" (Q4 2025)
                  </h3>
                  <ul className="space-y-2 text-slate-300">
                    <li>• Khám phá bí ẩn của Shadow Isles</li>
                    <li>• Cơ chế "Life & Death" - tướng có thể hồi sinh</li>
                    <li>• 10+ trait tối với gameplay kiểm soát battlefield</li>
                    <li>• Hệ thống "Soul Binding" kết nối các champion</li>
                  </ul>
                </CardContent>
              </Card>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4">🚀 Cải Tiến Client & Performance</h2>
              <p>Chúng tôi đang đầu tư mạnh vào việc nâng cấp trải nghiệm client:</p>
              <ul className="space-y-2 ml-6">
                <li>
                  • <strong>Loading time giảm 60%</strong> với hệ thống cache mới
                </li>
                <li>
                  • <strong>Mobile optimization</strong> - TFT Mobile sẽ mượt mà hơn bao giờ hết
                </li>
                <li>
                  • <strong>Cross-platform progression</strong> - đồng bộ hoàn hảo giữa PC và Mobile
                </li>
                <li>
                  • <strong>New UI/UX</strong> - giao diện được redesign hoàn toàn
                </li>
              </ul>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4">🌟 Tính Năng Cộng Đồng Mới</h2>
              <p>Năm 2025 sẽ chứng kiến sự ra đời của nhiều tính năng cộng đồng thú vị:</p>

              <div className="grid md:grid-cols-2 gap-6 my-6">
                <Card className="bg-gradient-to-br from-cyan-900/30 to-slate-900/50 border-cyan-800/50">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-cyan-400 mb-3">TFT Academy</h3>
                    <p className="text-slate-300 text-sm">
                      Hệ thống học tập tích hợp với AI coach, phân tích trận đấu chi tiết và lộ trình học từ Bronze đến
                      Challenger.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-amber-900/30 to-slate-900/50 border-amber-800/50">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-amber-400 mb-3">Guild System</h3>
                    <p className="text-slate-300 text-sm">
                      Tạo guild với bạn bè, thi đấu guild wars, chia sẻ chiến thuật và cùng nhau leo rank.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-900/30 to-slate-900/50 border-purple-800/50">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-purple-400 mb-3">Custom Lobbies</h3>
                    <p className="text-slate-300 text-sm">
                      Tạo phòng tùy chỉnh với rules riêng, perfect cho tournaments và scrimmage.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-900/30 to-slate-900/50 border-green-800/50">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-green-400 mb-3">Spectator Mode+</h3>
                    <p className="text-slate-300 text-sm">
                      Xem trận đấu với commentary AI, replay system và analysis tools chuyên nghiệp.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4">🏆 Esports & Competitive</h2>
              <p>TFT Esports sẽ có những bước tiến vượt bậc trong 2025:</p>
              <ul className="space-y-2 ml-6">
                <li>
                  • <strong>TFT World Championship 2025</strong> với prize pool $2M+
                </li>
                <li>
                  • <strong>Regional Leagues</strong> tại 8 khu vực trên thế giới
                </li>
                <li>
                  • <strong>Collegiate TFT</strong> - giải đấu dành cho sinh viên
                </li>
                <li>
                  • <strong>Creator Cup Series</strong> - streamer tournaments hàng tháng
                </li>
              </ul>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4">💭 Lời Kết</h2>
              <p>
                Năm 2025 sẽ là năm đột phá của TFT với những innovation chưa từng có. Chúng tôi cam kết mang đến trải
                nghiệm tốt nhất cho cộng đồng Tactician trên toàn thế giới.
              </p>
              <p>
                Hãy theo dõi các update tiếp theo và đừng quên chia sẻ ý kiến của bạn trên social media với hashtag{" "}
                <strong>#TFTRoadmap2025</strong>!
              </p>

              <div className="bg-gradient-to-r from-cyan-900/30 to-amber-900/30 border border-cyan-800/50 rounded-lg p-6 mt-8">
                <p className="text-center text-slate-200 font-medium">
                  "TFT không chỉ là game, mà là một cộng đồng. Và chúng tôi đang xây dựng tương lai cho cộng đồng này."
                  - Riot Mortdog
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
