import { Button } from "@/components/ui/button"
import { Sword, Target, Users, Trophy, Heart, Code, Gamepad2 } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const features = [
    {
      icon: Target,
      title: "Meta Analysis",
      description: "Phân tích meta chuyên sâu với dữ liệu real-time từ các trận đấu ranked cao nhất",
    },
    {
      icon: Code,
      title: "Advanced Tools",
      description: "Bộ công cụ mạnh mẽ giúp xây dựng đội hình, tính toán items và mô phỏng economy",
    },
    {
      icon: Users,
      title: "Community Hub",
      description: "Kết nối với cộng đồng TFT Việt Nam, chia sẻ kinh nghiệm và học hỏi từ cao thủ",
    },
    {
      icon: Trophy,
      title: "Tournaments",
      description: "Tổ chức và tham gia các giải đấu TFT với hệ thống ranking chuyên nghiệp",
    },
  ]

  const stats = [
    { label: "Người dùng hoạt động", value: "15,000+", color: "cyan" },
    { label: "Đội hình được phân tích", value: "50,000+", color: "yellow" },
    { label: "Giải đấu đã tổ chức", value: "150+", color: "green" },
    { label: "Hướng dẫn chất lượng", value: "500+", color: "purple" },
  ]

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-slate-950 to-yellow-500/10" />

        <div className="relative max-w-6xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-gradient-to-br from-cyan-500/20 to-yellow-500/20 border border-cyan-500/30">
              <Sword className="w-12 h-12 text-cyan-400" />
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-yellow-400 bg-clip-text text-transparent">
            Về TFT Arena Hub
          </h1>

          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Được tạo ra bởi những người đam mê TFT, TFT Arena Hub là nền tảng toàn diện nhất dành cho cộng đồng Đấu
            Trường Chân Lý Việt Nam. Chúng tôi cung cấp công cụ, phân tích và kết nối để giúp bạn trở thành chiến lược
            gia xuất sắc nhất.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white font-semibold px-8 py-3"
            >
              <Gamepad2 className="w-5 h-5 mr-2" />
              Bắt đầu ngay
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 font-semibold px-8 py-3 bg-transparent"
            >
              <Heart className="w-5 h-5 mr-2" />
              Tham gia cộng đồng
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 text-center hover:border-cyan-500/30 transition-all duration-300"
              >
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-yellow-400 bg-clip-text text-transparent">
              Tính năng nổi bật
            </h2>
            <p className="text-slate-400 text-lg">Những công cụ và dịch vụ giúp bạn chinh phục TFT</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-cyan-500/30 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-cyan-500/20 text-cyan-400 flex-shrink-0">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-yellow-400 bg-clip-text text-transparent">
            Sứ mệnh của chúng tôi
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed mb-8">
            Chúng tôi tin rằng mọi người chơi TFT đều có thể cải thiện và đạt được mục tiêu của mình. TFT Arena Hub được
            xây dựng để cung cấp những công cụ, kiến thức và cộng đồng cần thiết để biến ước mơ đó thành hiện thực. Từ
            người mới bắt đầu đến những cao thủ Challenger, chúng tôi có thứ gì đó dành cho tất cả mọi người.
          </p>
          <div className="flex justify-center">
            <Link href="/community">
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white font-semibold px-8 py-3"
              >
                Tham gia cộng đồng ngay
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
