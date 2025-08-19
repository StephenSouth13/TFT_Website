import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowLeft, Calendar, User, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"

export default function AIMatchmakingPage() {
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
              <Tag className="w-4 h-4 text-green-400" />
              <span className="text-green-400 text-sm font-medium">Technical</span>
              <span className="text-slate-500">•</span>
              <span className="text-blue-400 text-sm font-medium">AI</span>
            </div>

            <h1 className="text-4xl font-bold text-white mb-4">Cải tiến AI và Matchmaking</h1>

            <div className="flex items-center gap-6 text-slate-400 text-sm">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Riot Teamfight - Technical Lead</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>28/11/2024</span>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="mb-8">
            <Image
              src="/dev-ai-matchmaking.png"
              alt="AI and Matchmaking Improvements"
              width={800}
              height={400}
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>

          {/* Article Content */}
          <div className="prose prose-invert max-w-none">
            <div className="text-slate-300 leading-relaxed space-y-6">
              <p className="text-xl text-slate-200 font-medium">
                Xin chào các Tactician! Tôi là Teamfight từ Technical Team. Hôm nay tôi muốn chia sẻ về những cải tiến
                lớn trong hệ thống AI và Matchmaking mà chúng tôi đã triển khai.
              </p>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4">🤖 AI Bot Generation 3.0</h2>
              <p>
                Sau 2 năm phát triển, chúng tôi tự hào giới thiệu <strong>AI Bot Generation 3.0</strong> - thế hệ AI bot
                thông minh nhất từ trước đến nay.
              </p>

              <Card className="bg-slate-900/50 border-slate-800 my-6">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-cyan-400 mb-4">Cải Tiến Chính</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-bold text-amber-400 mb-2">Decision Making</h4>
                      <ul className="space-y-1 text-sm text-slate-300">
                        <li>• Neural network với 50M+ parameters</li>
                        <li>• Real-time meta adaptation</li>
                        <li>• Advanced positioning logic</li>
                        <li>• Economic optimization</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-purple-400 mb-2">Learning System</h4>
                      <ul className="space-y-1 text-sm text-slate-300">
                        <li>• Học từ 10M+ trận Challenger</li>
                        <li>• Adaptive strategy per meta</li>
                        <li>• Counter-play recognition</li>
                        <li>• Mistake pattern avoidance</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4">📊 Performance Metrics</h2>
              <p>Kết quả testing cho thấy AI Bot 3.0 có performance ấn tượng:</p>

              <div className="grid md:grid-cols-3 gap-4 my-6">
                <Card className="bg-gradient-to-br from-green-900/30 to-slate-900/50 border-green-800/50">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-green-400 mb-2">85%</div>
                    <div className="text-sm text-slate-300">Top 4 Rate</div>
                    <div className="text-xs text-slate-500 mt-1">vs 65% Gen 2.0</div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-cyan-900/30 to-slate-900/50 border-cyan-800/50">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-cyan-400 mb-2">2.1s</div>
                    <div className="text-sm text-slate-300">Avg Decision Time</div>
                    <div className="text-xs text-slate-500 mt-1">vs 4.3s Gen 2.0</div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-amber-900/30 to-slate-900/50 border-amber-800/50">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-amber-400 mb-2">Diamond</div>
                    <div className="text-sm text-slate-300">Peak Rank</div>
                    <div className="text-xs text-slate-500 mt-1">vs Plat Gen 2.0</div>
                  </CardContent>
                </Card>
              </div>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4">⚖️ Matchmaking Algorithm 2.0</h2>
              <p>Hệ thống matchmaking mới được thiết kế để tạo ra những trận đấu cân bằng và thú vị hơn:</p>

              <Card className="bg-slate-900/50 border-slate-800 my-6">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-purple-400 mb-4">Thuật Toán Mới</h3>

                  <div className="space-y-4">
                    <div className="border-l-4 border-cyan-400 pl-4">
                      <h4 className="font-bold text-cyan-400">Skill-Based Matching</h4>
                      <p className="text-sm text-slate-300">
                        Không chỉ dựa vào LP mà còn phân tích gameplay patterns, decision making speed, và meta
                        knowledge.
                      </p>
                    </div>

                    <div className="border-l-4 border-amber-400 pl-4">
                      <h4 className="font-bold text-amber-400">Playstyle Diversity</h4>
                      <p className="text-sm text-slate-300">
                        Đảm bảo mỗi lobby có mix của các playstyle khác nhau: aggro, econ, flex, one-trick, etc.
                      </p>
                    </div>

                    <div className="border-l-4 border-purple-400 pl-4">
                      <h4 className="font-bold text-purple-400">Regional Balance</h4>
                      <p className="text-sm text-slate-300">
                        Cân bằng ping và connection quality để đảm bảo fair play cho tất cả players.
                      </p>
                    </div>

                    <div className="border-l-4 border-green-400 pl-4">
                      <h4 className="font-bold text-green-400">Anti-Sniping Protection</h4>
                      <p className="text-sm text-slate-300">
                        Hệ thống phát hiện và ngăn chặn stream sniping, queue manipulation.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4">🔧 Technical Deep Dive</h2>
              <p>Đối với những ai quan tâm đến technical details, đây là cách hệ thống hoạt động:</p>

              <div className="grid md:grid-cols-2 gap-6 my-6">
                <Card className="bg-gradient-to-br from-blue-900/30 to-slate-900/50 border-blue-800/50">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-blue-400 mb-3">AI Architecture</h3>
                    <ul className="space-y-2 text-slate-300 text-sm">
                      <li>
                        • <strong>Transformer-based</strong> decision engine
                      </li>
                      <li>
                        • <strong>Monte Carlo Tree Search</strong> for planning
                      </li>
                      <li>
                        • <strong>Reinforcement Learning</strong> từ human games
                      </li>
                      <li>
                        • <strong>Multi-agent</strong> training environment
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-900/30 to-slate-900/50 border-red-800/50">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-red-400 mb-3">Matchmaking Stack</h3>
                    <ul className="space-y-2 text-slate-300 text-sm">
                      <li>
                        • <strong>Microservices</strong> architecture
                      </li>
                      <li>
                        • <strong>Real-time</strong> skill rating updates
                      </li>
                      <li>
                        • <strong>Machine Learning</strong> prediction models
                      </li>
                      <li>
                        • <strong>Global</strong> load balancing
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4">📈 Impact & Results</h2>
              <p>Sau 3 tháng triển khai, chúng tôi đã thấy những cải thiện đáng kể:</p>

              <Card className="bg-slate-900/50 border-slate-800 my-6">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-green-400 mb-4">Community Feedback</h3>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-cyan-400 mb-3">Positive Changes</h4>
                      <ul className="space-y-2 text-slate-300 text-sm">
                        <li>• Queue time giảm 35%</li>
                        <li>• Game quality tăng 42%</li>
                        <li>• Fewer "unwinnable" games</li>
                        <li>• Better rank progression</li>
                        <li>• Reduced toxicity</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-bold text-amber-400 mb-3">Player Satisfaction</h4>
                      <ul className="space-y-2 text-slate-300 text-sm">
                        <li>• 89% positive feedback</li>
                        <li>• 23% increase in daily players</li>
                        <li>• 31% longer session time</li>
                        <li>• 18% more ranked games</li>
                        <li>• Higher retention rate</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4">🔮 Tương Lai</h2>
              <p>Chúng tôi không dừng lại ở đây. Roadmap tiếp theo bao gồm:</p>

              <div className="space-y-4 my-6">
                <Card className="bg-gradient-to-r from-purple-900/20 to-transparent border-l-4 border-purple-400">
                  <CardContent className="p-4">
                    <h4 className="font-bold text-purple-400 mb-2">AI Coach System</h4>
                    <p className="text-sm text-slate-300">
                      AI sẽ có thể analyze gameplay và đưa ra suggestions real-time để giúp players improve.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-cyan-900/20 to-transparent border-l-4 border-cyan-400">
                  <CardContent className="p-4">
                    <h4 className="font-bold text-cyan-400 mb-2">Predictive Matchmaking</h4>
                    <p className="text-sm text-slate-300">
                      Dự đoán outcome và adjust matchmaking để tạo ra những trận đấu exciting nhất.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-green-900/20 to-transparent border-l-4 border-green-400">
                  <CardContent className="p-4">
                    <h4 className="font-bold text-green-400 mb-2">Cross-Platform Intelligence</h4>
                    <p className="text-sm text-slate-300">
                      AI sẽ học từ cả PC và Mobile để tạo ra unified experience across platforms.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-gradient-to-r from-blue-900/30 to-green-900/30 border border-blue-800/50 rounded-lg p-6 mt-8">
                <p className="text-center text-slate-200 font-medium">
                  "Technology should be invisible. Players should just feel that the game is more fun, more fair, and
                  more engaging." - Riot Teamfight
                </p>
              </div>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4">🙋‍♂️ FAQ</h2>
              <div className="space-y-4">
                <Card className="bg-slate-900/30 border-slate-800">
                  <CardContent className="p-4">
                    <p className="text-cyan-400 font-medium mb-2">Q: AI bot có thể đạt Challenger không?</p>
                    <p className="text-slate-300 text-sm">
                      A: Hiện tại peak là Diamond, nhưng chúng tôi đang train version có thể đạt Master+. Tuy nhiên mục
                      tiêu không phải là thay thế human players.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-slate-900/30 border-slate-800">
                  <CardContent className="p-4">
                    <p className="text-cyan-400 font-medium mb-2">Q: Matchmaking có bias theo region không?</p>
                    <p className="text-slate-300 text-sm">
                      A: Không, algorithm được design để fair cho tất cả regions. Chúng tôi monitor closely để đảm bảo
                      không có bias.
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
