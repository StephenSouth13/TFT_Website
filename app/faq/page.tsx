import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { HelpCircle, MessageCircle, Mail, Search } from "lucide-react"

export default function FAQPage() {
  const faqCategories = [
    {
      title: "Tài khoản & Đăng nhập",
      icon: "👤",
      questions: [
        {
          question: "Làm sao để tạo tài khoản trên TFT Arena Hub?",
          answer:
            "Bạn có thể tạo tài khoản bằng cách click vào nút 'Đăng nhập' ở góc phải trên cùng, sau đó chọn 'Đăng ký tài khoản mới'. Chúng tôi hỗ trợ đăng ký bằng email hoặc liên kết với tài khoản Riot Games.",
        },
        {
          question: "Tôi quên mật khẩu, làm sao để khôi phục?",
          answer:
            "Tại trang đăng nhập, click vào 'Quên mật khẩu?' và nhập email đã đăng ký. Chúng tôi sẽ gửi link khôi phục mật khẩu đến email của bạn trong vòng 5 phút.",
        },
        {
          question: "Có thể liên kết tài khoản Riot Games không?",
          answer:
            "Có! Sau khi đăng nhập, vào phần 'Hồ sơ' > 'Cài đặt' > 'Liên kết tài khoản Riot'. Điều này giúp đồng bộ rank và lịch sử trận đấu TFT của bạn.",
        },
      ],
    },
    {
      title: "Công cụ & Tính năng",
      icon: "🛠️",
      questions: [
        {
          question: "Team Builder hoạt động như thế nào?",
          answer:
            "Team Builder cho phép bạn kéo thả các champion để tạo đội hình, tự động tính toán synergy và đề xuất items tối ưu. Bạn có thể lưu và chia sẻ đội hình với cộng đồng.",
        },
        {
          question: "Meta Tracker cập nhật dữ liệu từ đâu?",
          answer:
            "Chúng tôi thu thập dữ liệu từ Riot API, phân tích hàng triệu trận đấu từ Challenger đến Iron, cập nhật mỗi 6 giờ để đảm bảo meta luôn chính xác nhất.",
        },
        {
          question: "Item Calculator có tính cả items mới không?",
          answer:
            "Có! Chúng tôi cập nhật database items ngay khi Riot phát hành patch mới. Tất cả items, augments và mechanics mới đều được tích hợp trong vòng 24h.",
        },
      ],
    },
    {
      title: "Sự kiện & Giải đấu",
      icon: "🏆",
      questions: [
        {
          question: "Làm sao để tham gia giải đấu?",
          answer:
            "Vào trang 'Sự kiện', chọn giải đấu bạn muốn tham gia và click 'Đăng ký'. Bạn cần có tài khoản đã xác minh và rank tối thiểu tùy theo từng giải.",
        },
        {
          question: "Giải thưởng được trao như thế nào?",
          answer:
            "Giải thưởng RP/VP được chuyển trực tiếp vào tài khoản Riot Games đã liên kết. Các phần thưởng khác như merchandise sẽ được gửi qua email đăng ký.",
        },
        {
          question: "Có thể xem lại trận đấu giải đấu không?",
          answer:
            "Có! Tất cả trận đấu giải đấu đều được ghi lại và có thể xem lại trong phần 'Lịch sử giải đấu' trên hồ sơ cá nhân của bạn.",
        },
      ],
    },
    {
      title: "Cộng đồng & Forum",
      icon: "👥",
      questions: [
        {
          question: "Quy tắc đăng bài trên forum là gì?",
          answer:
            "Vui lòng đọc 'Quy tắc cộng đồng' trước khi đăng. Tóm tắt: không spam, không toxic, không chia sẻ hack/cheat, tôn trọng thành viên khác.",
        },
        {
          question: "Làm sao để trở thành Top Contributor?",
          answer:
            "Top Contributor được tính dựa trên số upvote, chất lượng bài viết, và đóng góp cho cộng đồng. Hãy chia sẻ kiến thức hữu ích và tương tác tích cực!",
        },
        {
          question: "Có thể báo cáo nội dung vi phạm không?",
          answer:
            "Có! Click vào icon '⚠️' bên cạnh bài viết/comment vi phạm. Team moderator sẽ xem xét trong vòng 24h và xử lý phù hợp.",
        },
      ],
    },
    {
      title: "Kỹ thuật & Hỗ trợ",
      icon: "⚙️",
      questions: [
        {
          question: "Website không tải được, phải làm sao?",
          answer:
            "Thử refresh trang (Ctrl+F5), xóa cache browser, hoặc thử trình duyệt khác. Nếu vẫn lỗi, liên hệ support@tftarenahub.com với screenshot lỗi.",
        },
        {
          question: "Có app mobile không?",
          answer:
            "Hiện tại chưa có app riêng, nhưng website được tối ưu hoàn toàn cho mobile. Bạn có thể 'Add to Home Screen' để trải nghiệm như app native.",
        },
        {
          question: "Dữ liệu cá nhân có được bảo mật không?",
          answer:
            "Tuyệt đối! Chúng tôi tuân thủ GDPR và chỉ lưu trữ thông tin cần thiết. Đọc thêm tại 'Chính sách bảo mật' ở footer.",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10" />
        <div className="container max-w-4xl mx-auto relative text-center">
          <div className="mb-8">
            <HelpCircle className="w-16 h-16 text-blue-400 mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Câu hỏi thường gặp
              </span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Tìm câu trả lời nhanh chóng cho những thắc mắc phổ biến về TFT Arena Hub
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="outline" className="border-blue-500/30 text-blue-400 px-4 py-2">
              <Search className="w-4 h-4 mr-2" />
              Tìm kiếm nhanh
            </Badge>
            <Badge variant="outline" className="border-purple-500/30 text-purple-400 px-4 py-2">
              <MessageCircle className="w-4 h-4 mr-2" />
              Hỗ trợ 24/7
            </Badge>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 px-4">
        <div className="container max-w-4xl mx-auto">
          <div className="space-y-8">
            {faqCategories.map((category, categoryIndex) => (
              <Card key={categoryIndex} className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-2xl text-white">
                    <span className="text-2xl">{category.icon}</span>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="space-y-2">
                    {category.questions.map((faq, faqIndex) => (
                      <AccordionItem
                        key={faqIndex}
                        value={`${categoryIndex}-${faqIndex}`}
                        className="border border-slate-700/50 rounded-lg px-4 data-[state=open]:border-slate-600"
                      >
                        <AccordionTrigger className="text-left text-slate-200 hover:text-cyan-400 py-4">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-300 pb-4 leading-relaxed">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-16 px-4 bg-gradient-to-r from-slate-900/50 to-slate-800/50">
        <div className="container max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Vẫn cần hỗ trợ?</h2>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            Không tìm thấy câu trả lời? Đội ngũ hỗ trợ của chúng tôi luôn sẵn sàng giúp đỡ bạn 24/7
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold px-8 py-3">
              <MessageCircle className="w-5 h-5 mr-2" />
              Chat trực tiếp
            </Button>
            <Button
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-800 px-8 py-3 bg-transparent"
            >
              <Mail className="w-5 h-5 mr-2" />
              Gửi email hỗ trợ
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
