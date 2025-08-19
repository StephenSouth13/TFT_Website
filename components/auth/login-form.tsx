"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff, Mail, Lock, LogIn } from "lucide-react"
import Link from "next/link"

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("quachthanhlong2k3@gmail.com")
  const [password, setPassword] = useState("123456")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email === "quachthanhlong2k3@gmail.com" && password === "123456") {
      // Save login state to localStorage
      localStorage.setItem("isLoggedIn", "true")
      localStorage.setItem("userEmail", email)
      localStorage.setItem("userName", "Quách Thành Long")

      alert("Đăng nhập thành công! Chuyển hướng về trang chủ...")
      window.location.href = "/"
    } else {
      alert("Email hoặc mật khẩu không đúng!")
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-cyan-500/20 to-yellow-500/20 border border-cyan-500/30 mb-4">
            <LogIn className="w-8 h-8 text-cyan-400" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-yellow-400 bg-clip-text text-transparent mb-2">
            Đăng nhập
          </h1>
          <p className="text-slate-400">Chào mừng trở lại TFT Arena Hub</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-slate-300">
              Email
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-cyan-500/20"
                placeholder="Nhập email của bạn"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-slate-300">
              Mật khẩu
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 pr-10 bg-slate-800/50 border-slate-700 text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-cyan-500/20"
                placeholder="Nhập mật khẩu"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-300"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="rounded border-slate-700 bg-slate-800 text-cyan-500 focus:ring-cyan-500/20"
              />
              <span className="ml-2 text-sm text-slate-400">Ghi nhớ đăng nhập</span>
            </label>
            <Link href="/forgot-password" className="text-sm text-cyan-400 hover:text-cyan-300">
              Quên mật khẩu?
            </Link>
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white font-semibold py-3 rounded-lg shadow-lg shadow-cyan-500/25"
          >
            Đăng nhập
          </Button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-slate-400">
            Chưa có tài khoản?{" "}
            <Link href="/register" className="text-cyan-400 hover:text-cyan-300 font-semibold">
              Đăng ký ngay
            </Link>
          </p>
        </div>

        <div className="mt-6 p-4 bg-slate-800/30 rounded-lg border border-slate-700">
          <p className="text-xs text-slate-400 mb-2">Tài khoản demo:</p>
          <p className="text-xs text-cyan-400">Email: quachthanhlong2k3@gmail.com</p>
          <p className="text-xs text-cyan-400">Password: 123456</p>
        </div>
      </div>
    </div>
  )
}
