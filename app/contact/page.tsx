import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, MessageSquare, Bug, Lightbulb } from "lucide-react"

export default function ContactPage() {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      description: "Gửi email cho chúng tôi",
      value: "stephensouth1307@gmail.com",
      action: "mailto:stephensouth1307@gmail.com",
    },
    {
      icon: Phone,
      title: "Điện thoại",
      description: "Gọi trực tiếp",
      value: "0979 137 018",
      action: "tel:+84979137018",
    },
    {
      icon: MapPin,
      title: "Địa chỉ",
      description: "Văn phòng chính",
      value: "Ho Chi Minh City, Vietnam",
      action: null,
    },
  ]

  const supportTypes = [
    {
      icon: MessageSquare,
      title: "Hỗ trợ chung",
      description: "Câu hỏi về tính năng, tài khoản",
    },
    {
      icon: Bug,
      title: "Báo lỗi",
      description: "Phát hiện bug hoặc lỗi hệ thống",
    },
    {
      icon: Lightbulb,
      title: "Đề xuất tính năng",
      description: "Ý tưởng cải thiện website",
    },
  ]

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-slate-950 to-yellow-500/10" />

        <div className="relative max-w-6xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-gradient-to-br from-cyan-500/20 to-yellow-500/20 border border-cyan-500/30">
              <Mail className="w-12 h-12 text-cyan-400" />
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-yellow-400 bg-clip-text text-transparent">
            Liên hệ với chúng tôi
          </h1>

          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Có câu hỏi, góp ý hoặc cần hỗ trợ? Chúng tôi luôn sẵn sàng lắng nghe và giúp đỡ bạn. Hãy liên hệ với chúng
            tôi qua các kênh dưới đây.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Gửi tin nhắn</h2>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name" className="text-slate-300">
                    Họ tên
                  </Label>
                  <Input
                    id="name"
                    className="mt-2 bg-slate-800/50 border-slate-700 text-white placeholder-slate-400 focus:border-cyan-500"
                    placeholder="Nhập họ tên của bạn"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-slate-300">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    className="mt-2 bg-slate-800/50 border-slate-700 text-white placeholder-slate-400 focus:border-cyan-500"
                    placeholder="Nhập email của bạn"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="subject" className="text-slate-300">
                  Chủ đề
                </Label>
                <Input
                  id="subject"
                  className="mt-2 bg-slate-800/50 border-slate-700 text-white placeholder-slate-400 focus:border-cyan-500"
                  placeholder="Chủ đề tin nhắn"
                />
              </div>

              <div>
                <Label htmlFor="message" className="text-slate-300">
                  Nội dung
                </Label>
                <Textarea
                  id="message"
                  rows={6}
                  className="mt-2 bg-slate-800/50 border-slate-700 text-white placeholder-slate-400 focus:border-cyan-500 resize-none"
                  placeholder="Nhập nội dung tin nhắn của bạn..."
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white font-semibold py-3"
              >
                Gửi tin nhắn
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Thông tin liên hệ</h2>
              <div className="space-y-6">
                {contactMethods.map((method, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-cyan-500/20 text-cyan-400 flex-shrink-0">
                      <method.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">{method.title}</h3>
                      <p className="text-slate-400 text-sm mb-2">{method.description}</p>
                      {method.action ? (
                        <a href={method.action} className="text-cyan-400 hover:text-cyan-300 transition-colors">
                          {method.value}
                        </a>
                      ) : (
                        <span className="text-slate-300">{method.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Support Types */}
            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Loại hỗ trợ</h2>
              <div className="space-y-4">
                {supportTypes.map((type, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-slate-800/30 rounded-lg">
                    <div className="p-2 rounded-lg bg-yellow-500/20 text-yellow-400 flex-shrink-0">
                      <type.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">{type.title}</h3>
                      <p className="text-slate-400 text-sm">{type.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Response Time */}
            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-4">Thời gian phản hồi</h2>
              <div className="space-y-3 text-slate-300">
                <div className="flex justify-between">
                  <span>Email hỗ trợ:</span>
                  <span className="text-cyan-400">24-48 giờ</span>
                </div>
                <div className="flex justify-between">
                  <span>Báo lỗi khẩn cấp:</span>
                  <span className="text-yellow-400">2-6 giờ</span>
                </div>
                <div className="flex justify-between">
                  <span>Đề xuất tính năng:</span>
                  <span className="text-green-400">3-7 ngày</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
