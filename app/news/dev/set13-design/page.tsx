import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowLeft, Calendar, User, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"

export default function Set13DesignPage() {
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
              <Tag className="w-4 h-4 text-purple-400" />
              <span className="text-purple-400 text-sm font-medium">Design</span>
              <span className="text-slate-500">•</span>
              <span className="text-cyan-400 text-sm font-medium">Set 13</span>
            </div>

            <h1 className="text-4xl font-bold text-white mb-4">Behind the Scenes: Thiết kế Set 13</h1>

            <div className="flex items-center gap-6 text-slate-400 text-sm">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Riot Kent - Game Designer</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>05/12/2024</span>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="mb-8">
            <Image
              src="/dev-set13-design.png"
              alt="Set 13 Design Process"
              width={800}
              height={400}
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>

          {/* Article Content */}
          <div className="prose prose-invert max-w-none">
            <div className="text-slate-300 leading-relaxed space-y-6">
              <p className="text-xl text-slate-200 font-medium">
                Xin chào các Tactician! Tôi là Kent từ team Design, và hôm nay tôi muốn chia sẻ với các bạn về hành
                trình tạo ra Set 13 - "Into the Arcane".
              </p>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4">🎨 Từ Ý Tưởng Đến Thực Tế</h2>
              <p>
                Việc thiết kế một Set TFT không phải là quá trình đơn giản. Với Set 13, chúng tôi đã dành{" "}
                <strong>18 tháng</strong> để từ ý tưởng ban đầu đến sản phẩm hoàn thiện.
              </p>

              <Card className="bg-slate-900/50 border-slate-800 my-6">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-cyan-400 mb-3">Timeline Phát Triển</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
                      <span>
                        <strong>Tháng 1-3/2023:</strong> Brainstorming và concept art
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-amber-400 rounded-full"></div>
                      <span>
                        <strong>Tháng 4-8/2023:</strong> Prototype và testing nội bộ
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                      <span>
                        <strong>Tháng 9-12/2023:</strong> Alpha testing và iteration
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                      <span>
                        <strong>Tháng 1-6/2024:</strong> Beta testing và polish
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4">⚡ Thử Thách Lớn Nhất</h2>
              <p>
                Thử thách lớn nhất khi thiết kế Set 13 là làm sao để{" "}
                <strong>cân bằng giữa theme Arcane và gameplay TFT</strong>. Arcane có những nhân vật và câu chuyện rất
                mạnh mẽ, nhưng chúng tôi cần đảm bảo rằng gameplay vẫn là ưu tiên hàng đầu.
              </p>

              <div className="grid md:grid-cols-2 gap-6 my-6">
                <Card className="bg-gradient-to-br from-red-900/30 to-slate-900/50 border-red-800/50">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-red-400 mb-3">Thử Thách</h3>
                    <ul className="space-y-2 text-slate-300 text-sm">
                      <li>• Jinx quá mạnh trong lore nhưng phải cân bằng</li>
                      <li>• Vi và Jinx relationship phức tạp</li>
                      <li>• Hextech trait khó design</li>
                      <li>• Zaun vs Piltover dynamics</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-900/30 to-slate-900/50 border-green-800/50">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-green-400 mb-3">Giải Pháp</h3>
                    <ul className="space-y-2 text-slate-300 text-sm">
                      <li>• Tạo synergy đặc biệt cho Vi-Jinx</li>
                      <li>• Hextech trait với stacking mechanic</li>
                      <li>• Regional traits cho Zaun/Piltover</li>
                      <li>• Emotional storytelling qua gameplay</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4">🔬 Quá Trình Testing</h2>
              <p>
                Testing là phần quan trọng nhất trong quá trình thiết kế. Chúng tôi đã thực hiện hơn{" "}
                <strong>10,000 trận test</strong> với các cấu hình khác nhau:
              </p>

              <Card className="bg-slate-900/50 border-slate-800 my-6">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-amber-400 mb-4">Testing Phases</h3>

                  <div className="space-y-4">
                    <div className="border-l-4 border-cyan-400 pl-4">
                      <h4 className="font-bold text-cyan-400">Phase 1: Internal Testing</h4>
                      <p className="text-sm text-slate-300">Team design và balance team test các mechanic cơ bản</p>
                    </div>

                    <div className="border-l-4 border-amber-400 pl-4">
                      <h4 className="font-bold text-amber-400">Phase 2: Alpha Testing</h4>
                      <p className="text-sm text-slate-300">50 pro players và content creators test và feedback</p>
                    </div>

                    <div className="border-l-4 border-purple-400 pl-4">
                      <h4 className="font-bold text-purple-400">Phase 3: Beta Testing</h4>
                      <p className="text-sm text-slate-300">10,000 players từ cộng đồng test trên PBE</p>
                    </div>

                    <div className="border-l-4 border-green-400 pl-4">
                      <h4 className="font-bold text-green-400">Phase 4: Live Testing</h4>
                      <p className="text-sm text-slate-300">Monitoring và adjustment sau khi release</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4">🎯 Những Bài Học Quan Trọng</h2>
              <p>Sau 18 tháng làm việc với Set 13, chúng tôi đã học được rất nhiều điều:</p>

              <div className="space-y-4 my-6">
                <Card className="bg-gradient-to-r from-cyan-900/20 to-transparent border-l-4 border-cyan-400">
                  <CardContent className="p-4">
                    <h4 className="font-bold text-cyan-400 mb-2">1. Theme Không Phải Là Tất Cả</h4>
                    <p className="text-sm text-slate-300">
                      Dù Arcane rất hấp dẫn, nhưng gameplay mechanics phải được ưu tiên. Một trait đẹp mắt nhưng không
                      fun sẽ bị ignore.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-amber-900/20 to-transparent border-l-4 border-amber-400">
                  <CardContent className="p-4">
                    <h4 className="font-bold text-amber-400 mb-2">2. Community Feedback Vô Giá</h4>
                    <p className="text-sm text-slate-300">
                      Những feedback từ cộng đồng trong beta đã giúp chúng tôi tìm ra và fix hơn 200 bugs và balance
                      issues.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-purple-900/20 to-transparent border-l-4 border-purple-400">
                  <CardContent className="p-4">
                    <h4 className="font-bold text-purple-400 mb-2">3. Iteration Là Chìa Khóa</h4>
                    <p className="text-sm text-slate-300">
                      Hextech trait đã được redesign 7 lần trước khi có version cuối cùng. Đừng ngại thay đổi nếu cần
                      thiết.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-green-900/20 to-transparent border-l-4 border-green-400">
                  <CardContent className="p-4">
                    <h4 className="font-bold text-green-400 mb-2">4. Visual Clarity Quan Trọng</h4>
                    <p className="text-sm text-slate-300">
                      Players cần hiểu ngay được gì đang xảy ra. Chúng tôi đã đơn giản hóa nhiều VFX để tăng clarity.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4">🚀 Tương Lai</h2>
              <p>
                Set 13 chỉ là bước đầu. Chúng tôi đang áp dụng những bài học từ Set 13 vào các Set tiếp theo. Expect
                những innovation thú vị hơn nữa!
              </p>

              <div className="bg-gradient-to-r from-purple-900/30 to-cyan-900/30 border border-purple-800/50 rounded-lg p-6 mt-8">
                <p className="text-center text-slate-200 font-medium">
                  "Design không phải là nghệ thuật, mà là khoa học. Mỗi decision đều phải có data và reasoning đằng
                  sau." - Riot Kent
                </p>
              </div>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4">💬 Q&A Với Cộng Đồng</h2>
              <div className="space-y-4">
                <Card className="bg-slate-900/30 border-slate-800">
                  <CardContent className="p-4">
                    <p className="text-cyan-400 font-medium mb-2">Q: Tại sao Jinx lại là 4-cost thay vì 5-cost?</p>
                    <p className="text-slate-300 text-sm">
                      A: Chúng tôi muốn Jinx accessible hơn cho mid-game comps. 5-cost sẽ làm cô ấy quá niche và khó
                      build around.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-slate-900/30 border-slate-800">
                  <CardContent className="p-4">
                    <p className="text-cyan-400 font-medium mb-2">Q: Hextech trait có quá mạnh không?</p>
                    <p className="text-slate-300 text-sm">
                      A: Chúng tôi đang monitor closely. Nếu cần thiết sẽ có adjustments trong patch tiếp theo.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
