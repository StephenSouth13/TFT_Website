import { Shield, Eye, Database, Lock, UserCheck, AlertTriangle } from "lucide-react"

export default function PrivacyPage() {
  const sections = [
    {
      icon: Database,
      title: "Thông tin chúng tôi thu thập",
      content: [
        "Thông tin tài khoản: email, tên người dùng, mật khẩu được mã hóa",
        "Dữ liệu game: thống kê trận đấu, rank, đội hình yêu thích",
        "Thông tin thiết bị: IP address, loại trình duyệt, hệ điều hành",
        "Cookies và dữ liệu phiên: để duy trì đăng nhập và cá nhân hóa trải nghiệm",
      ],
    },
    {
      icon: Eye,
      title: "Cách chúng tôi sử dụng thông tin",
      content: [
        "Cung cấp và cải thiện dịch vụ TFT Arena Hub",
        "Phân tích meta và tạo nội dung hướng dẫn",
        "Gửi thông báo về cập nhật và sự kiện (nếu bạn đồng ý)",
        "Bảo mật tài khoản và phát hiện hoạt động bất thường",
        "Hỗ trợ khách hàng và giải quyết vấn đề kỹ thuật",
      ],
    },
    {
      icon: Lock,
      title: "Bảo mật thông tin",
      content: [
        "Mã hóa SSL/TLS cho tất cả dữ liệu truyền tải",
        "Mật khẩu được hash bằng thuật toán bcrypt",
        "Máy chủ được bảo vệ bởi firewall và monitoring 24/7",
        "Backup dữ liệu định kỳ với mã hóa end-to-end",
        "Kiểm tra bảo mật định kỳ và cập nhật hệ thống",
      ],
    },
    {
      icon: UserCheck,
      title: "Quyền của bạn",
      content: [
        "Truy cập và tải xuống dữ liệu cá nhân",
        "Chỉnh sửa hoặc cập nhật thông tin tài khoản",
        "Xóa tài khoản và dữ liệu liên quan",
        "Từ chối nhận email marketing",
        "Khiếu nại về việc xử lý dữ liệu cá nhân",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-slate-950 to-yellow-500/10" />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-gradient-to-br from-cyan-500/20 to-yellow-500/20 border border-cyan-500/30">
              <Shield className="w-12 h-12 text-cyan-400" />
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-yellow-400 bg-clip-text text-transparent">
            Chính sách bảo mật
          </h1>

          <p className="text-xl text-slate-300 mb-8 leading-relaxed">
            Chúng tôi cam kết bảo vệ quyền riêng tư và dữ liệu cá nhân của bạn. Tài liệu này giải thích cách chúng tôi
            thu thập, sử dụng và bảo vệ thông tin của bạn.
          </p>

          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <AlertTriangle className="w-5 h-5 text-yellow-400" />
              <span className="font-semibold text-yellow-400">Cập nhật lần cuối</span>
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
        </div>

        {/* Contact Section */}
        <div className="mt-16 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Có câu hỏi về chính sách bảo mật?</h2>
          <p className="text-slate-300 mb-6">
            Nếu bạn có bất kỳ câu hỏi nào về cách chúng tôi xử lý dữ liệu cá nhân, vui lòng liên hệ với chúng tôi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:stephensouth1307@gmail.com"
              className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white font-semibold rounded-lg transition-all duration-300"
            >
              Gửi email cho chúng tôi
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
