import Link from "next/link"
import { Sword, Facebook, Twitter, Youtube, Twitch, Github, Linkedin, Mail, Phone, MapPin } from "lucide-react"

const footerLinks = {
  "Sản phẩm": [
    { name: "Meta Tracker", href: "/meta" },
    { name: "Team Builder", href: "/tools" },
    { name: "Item Calculator", href: "/tools" },
    { name: "Sự kiện & Giải đấu", href: "/events" },
  ],
  "Cộng đồng": [
    { name: "Forum thảo luận", href: "/community" },
    { name: "Hồ sơ cá nhân", href: "/profile" },
    { name: "Leaderboard", href: "/events" },
    { name: "Top Contributors", href: "/community" },
  ],
  "Hỗ trợ": [
    { name: "Hướng dẫn sử dụng", href: "/guides" },
    { name: "FAQ", href: "/faq" },
    { name: "Liên hệ", href: "/contact" },
    { name: "Về chúng tôi", href: "/about" },
  ],
}

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "Twitter", icon: Twitter, href: "#" },
  { name: "YouTube", icon: Youtube, href: "#" },
  { name: "Twitch", icon: Twitch, href: "#" },
]

export function Footer() {
  return (
    <footer className="bg-slate-900/50 border-t border-slate-800">
      <div className="container max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="p-1 rounded-lg bg-gradient-to-br from-cyan-500/20 to-yellow-500/20 border border-cyan-500/30">
                <Sword className="h-6 w-6 text-cyan-400" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-yellow-400 bg-clip-text text-transparent">
                TFT Arena Hub
              </span>
            </Link>
            <p className="text-slate-400 mb-6 max-w-md leading-relaxed">
              Nơi hội tụ của những chiến lược gia Đấu Trường Chân Lý. Cập nhật meta, xây dựng đội hình và kết nối với
              cộng đồng TFT Việt Nam.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="text-slate-400 hover:text-cyan-400 transition-colors p-2 rounded-lg hover:bg-slate-800/50"
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-white mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8">
          <div className="bg-slate-800/30 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">Nhà phát triển</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-cyan-400 mb-2">Quách Thành Long</h4>
                <p className="text-slate-400 text-sm mb-3">Senior Developer & TFT Content Creator</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Mail className="w-4 h-4 text-cyan-400" />
                    <a href="mailto:stephensouth1307@gmail.com" className="hover:text-cyan-400 transition-colors">
                      stephensouth1307@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <Phone className="w-4 h-4 text-cyan-400" />
                    <span>0979 137 018</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <MapPin className="w-4 h-4 text-cyan-400" />
                    <span>Ho Chi Minh City, Vietnam</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-yellow-400 mb-3">Kết nối</h4>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://github.com/StephenSouth13"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/quach-long-338018274/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                  <a
                    href="https://x.com/SouthSteph1307"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    <Twitter className="w-4 h-4" />
                    Twitter/X
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-slate-400">© 2025 TFT Arena Hub. Tất cả quyền được bảo lưu.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-sm text-slate-400 hover:text-cyan-400 transition-colors">
                Chính sách bảo mật
              </Link>
              <Link href="/terms" className="text-sm text-slate-400 hover:text-cyan-400 transition-colors">
                Điều khoản sử dụng
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
