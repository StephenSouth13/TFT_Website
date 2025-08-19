"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Sword, Trophy, Users, BarChart3, Wrench, User, LogOut, Newspaper, ChevronDown } from "lucide-react"

const navItems = [
  { name: "Trang chủ", href: "/", icon: null },
  { name: "Meta & Đội hình", href: "/meta", icon: BarChart3 },
  { name: "Công cụ", href: "/tools", icon: Wrench },
  { name: "Sự kiện", href: "/events", icon: Trophy },
  { name: "Tin tức", href: "/news", icon: Newspaper },
  { name: "Cộng đồng", href: "/community", icon: Users },
]

const supportItems = [
  { name: "Hướng dẫn", href: "/guide" },
  { name: "FAQ", href: "/faq" },
  { name: "Liên hệ", href: "/contact" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserName] = useState("")
  const [showSupport, setShowSupport] = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  useEffect(() => {
    const loginStatus = localStorage.getItem("isLoggedIn")
    const storedUserName = localStorage.getItem("userName")
    if (loginStatus === "true") {
      setIsLoggedIn(true)
      setUserName(storedUserName || "User")
    }
  }, [])

  const handleLogin = () => {
    window.location.href = "/login"
  }

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn")
    localStorage.removeItem("userEmail")
    localStorage.removeItem("userName")
    setIsLoggedIn(false)
    setUserName("")
    alert("Đã đăng xuất thành công!")
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/95 backdrop-blur supports-[backdrop-filter]:bg-slate-950/80">
      <div className="container max-w-7xl mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <div className="p-1 rounded-lg bg-gradient-to-br from-cyan-500/20 to-yellow-500/20 border border-cyan-500/30">
            <Sword className="h-6 w-6 text-cyan-400" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-yellow-400 bg-clip-text text-transparent">
            TFT Arena Hub
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center space-x-1 text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors"
            >
              {item.icon && <item.icon className="h-4 w-4" />}
              <span>{item.name}</span>
            </Link>
          ))}

          {/* Dropdown Hỗ trợ */}
          <div className="relative">
            <button
              onMouseEnter={() => setShowSupport(true)}
              onMouseLeave={() => setShowSupport(false)}
              className="flex items-center space-x-1 text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors"
            >
              <span>Hỗ trợ</span>
            </button>
            {showSupport && (
              <div
                onMouseEnter={() => setShowSupport(true)}
                onMouseLeave={() => setShowSupport(false)}
                className="absolute top-full left-0 mt-2 w-40 bg-slate-900 border border-slate-700 rounded-lg shadow-xl z-50"
              >
                {supportItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block px-4 py-2 text-sm text-slate-300 hover:text-cyan-400 hover:bg-slate-800 first:rounded-t-lg last:rounded-b-lg transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {isLoggedIn ? (
            <div className="relative">
              <button
                onMouseEnter={() => setShowProfile(true)}
                onMouseLeave={() => setShowProfile(false)}
                className="flex items-center space-x-2 text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors"
              >
                <User className="h-4 w-4" />
                <span>{userName}</span>
                <ChevronDown className="h-3 w-3" />
              </button>
              {showProfile && (
                <div
                  onMouseEnter={() => setShowProfile(true)}
                  onMouseLeave={() => setShowProfile(false)}
                  className="absolute top-full right-0 mt-2 w-48 bg-slate-900 border border-slate-700 rounded-lg shadow-xl z-50"
                >
                  <Link
                    href="/profile"
                    className="flex items-center space-x-2 px-4 py-3 text-sm text-slate-300 hover:text-cyan-400 hover:bg-slate-800 rounded-t-lg transition-colors"
                  >
                    <User className="h-4 w-4" />
                    <span>Hồ sơ cá nhân</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 w-full px-4 py-3 text-sm text-slate-300 hover:text-red-400 hover:bg-slate-800 rounded-b-lg transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Đăng xuất</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Button
              onClick={handleLogin}
              className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white font-semibold shadow-lg shadow-cyan-500/25"
            >
              Đăng nhập
            </Button>
          )}
        </nav>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="text-slate-300 hover:text-cyan-400 hover:bg-slate-800">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80 bg-slate-900 border-slate-800">
            <div className="flex flex-col space-y-4 mt-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-2 text-lg font-medium text-slate-300 hover:text-cyan-400 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.icon && <item.icon className="h-5 w-5" />}
                  <span>{item.name}</span>
                </Link>
              ))}

              {/* Support links for mobile */}
              <div className="border-t border-slate-800 pt-4">
                <p className="text-sm font-medium text-slate-400 mb-3">Hỗ trợ</p>
                {supportItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block py-2 text-slate-300 hover:text-cyan-400 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              {isLoggedIn ? (
                <div className="space-y-3 pt-4 border-t border-slate-800">
                  <div className="text-sm text-slate-400">Xin chào, {userName}!</div>
                  <Link
                    href="/profile"
                    className="flex items-center space-x-2 text-lg font-medium text-slate-300 hover:text-cyan-400 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <User className="h-5 w-5" />
                    <span>Hồ sơ</span>
                  </Link>
                  <Button
                    onClick={() => {
                      handleLogout()
                      setIsOpen(false)
                    }}
                    variant="outline"
                    className="w-full border-slate-700 text-slate-300 hover:bg-slate-800 bg-transparent"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Đăng xuất
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={() => {
                    handleLogin()
                    setIsOpen(false)
                  }}
                  className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white font-semibold mt-4"
                >
                  Đăng nhập
                </Button>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
