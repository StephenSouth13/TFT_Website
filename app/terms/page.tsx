import { FileText, Users, Shield, AlertCircle, Scale, Gavel } from "lucide-react"

export default function TermsPage() {
  const sections = [
    {
      icon: Users,
      title: "Điều khoản sử dụng",
      content: [
        "Bạn phải từ 13 tuổi trở lên để sử dụng dịch vụ",
        "Một người chỉ được tạo một tài khoản duy nhất",
        "Bạn chịu trách nhiệm bảo mật thông tin đăng nhập",
        "Không được chia sẻ tài khoản với người khác",
        "Tuân thủ các quy định của cộng đồng và luật pháp Việt Nam",
      ],
    },
    {
      icon: Shield,
      title: "Quy tắc cộng đồng",
      content: [
        "Không spam, quảng cáo hoặc nội dung không phù hợp",
        "Tôn trọng các thành viên khác, không toxic hoặc harassment",
        "Không chia sẻ thông tin cá nhân của người khác",
        "Không sử dụng bot hoặc công cụ tự động",
        "Báo cáo vi phạm cho admin thay vì tự xử lý",
      ],
    },
    {
      icon: Scale,
      title: "Sở hữu trí tuệ",
      content: [
        "Nội dung trên TFT Arena Hub thuộc sở hữu của chúng tôi",
        "Bạn có thể chia sẻ nội dung với ghi nguồn rõ ràng",
        "Không được sao chép toàn bộ website hoặc database",
        "Hình ảnh và logo TFT thuộc quyền sở hữu của Riot Games",
        "Nội dung do người dùng tạo vẫn thuộc quyền sở hữu của họ",
      ],
    },
    {
      icon: Gavel,
      title: "Trách nhiệm và giới hạn",
      content: [
        "Dịch vụ được cung cấp 'như hiện tại' không bảo đảm 100% chính xác",
        "Chúng tôi không chịu trách nhiệm về thiệt hại từ việc sử dụng dịch vụ",
        "Có thể tạm ngưng dịch vụ để bảo trì hoặc nâng cấp",
        "Không bảo đảm dịch vụ hoạt động liên tục không gián đoạn",
        "Người dùng tự chịu trách nhiệm về quyết định dựa trên thông tin từ website",
      ],
    },
  ]

  const violations = [
    "Cảnh báo lần đầu cho vi phạm nhẹ",
    "Tạm khóa tài khoản 7-30 ngày cho vi phạm nghiêm trọng",
    "Khóa vĩnh viễn cho vi phạm rất nghiêm trọng hoặc tái phạm",
    "Xóa nội dung vi phạm và thông báo cho người dùng",
    "Báo cáo cho cơ quan chức năng nếu vi phạm pháp luật",
  ]

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-slate-950 to-yellow-500/10" />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-gradient-to-br from-cyan-500/20 to-yellow-500/20 border border-cyan-500/30">
              <FileText className="w-12 h-12 text-cyan-400" />
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-yellow-400 bg-clip-text text-transparent">
            Điều khoản dịch vụ
          </h1>

          <p className="text-xl text-slate-300 mb-8 leading-relaxed">
            Bằng việc sử dụng TFT Arena Hub, bạn đồng ý tuân thủ các điều khoản và điều kiện dưới đây. Vui lòng đọc kỹ
            trước khi sử dụng dịch vụ.
          </p>

          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <AlertCircle className="w-5 h-5 text-yellow-400" />
              <span className="font-semibold text-yellow-400">Có hiệu lực từ</span>
            </div>
            <p className="text-slate-300">15 tháng 1, 2025</p>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="space-y-12">
          {sections.map((section, index) => (
            <div key={index} className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-lg bg-cyan-500/20 text-cyan-400 flex-shrink-0">
                  <section.icon className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-white">{section.title}</h2>
              </div>

              <ul className="space-y-3">
                {section.content.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                    <span className="text-slate-300 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Violations Section */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-red-500/30 rounded-xl p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 rounded-lg bg-red-500/20 text-red-400 flex-shrink-0">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-white">Xử lý vi phạm</h2>
            </div>

            <p className="text-slate-300 mb-4">
              Khi phát hiện vi phạm điều khoản, chúng tôi sẽ áp dụng các biện pháp sau:
            </p>

            <ul className="space-y-3">
              {violations.map((item, itemIndex) => (
                <li key={itemIndex} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                  <span className="text-slate-300 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Updates Section */}
        <div className="mt-16 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-white mb-4">Cập nhật điều khoản</h2>
          <p className="text-slate-300 mb-4">
            Chúng tôi có thể cập nhật điều khoản dịch vụ theo thời gian. Những thay đổi quan trọng sẽ được thông báo qua
            email hoặc thông báo trên website ít nhất 30 ngày trước khi có hiệu lực.
          </p>
          <p className="text-slate-300">
            Việc tiếp tục sử dụng dịch vụ sau khi điều khoản mới có hiệu lực đồng nghĩa với việc bạn chấp nhận các thay
            đổi đó.
          </p>
        </div>

        {/* Contact Section */}
        <div className="mt-16 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Có thắc mắc về điều khoản?</h2>
          <p className="text-slate-300 mb-6">
            Nếu bạn có câu hỏi về điều khoản dịch vụ, vui lòng liên hệ với chúng tôi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:stephensouth1307@gmail.com"
              className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white font-semibold rounded-lg transition-all duration-300"
            >
              Gửi email hỗ trợ
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 border border-slate-700 text-slate-300 hover:bg-slate-800 bg-transparent font-semibold rounded-lg transition-all duration-300"
            >
              Trang liên hệ
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
