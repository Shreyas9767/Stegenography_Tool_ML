"use client"

import { motion } from "framer-motion"
import { Shield, Lock, Eye, Zap, Github, ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { signIn } from "next-auth/react"
import Link from "next/link"

export default function LandingPage() {
  const features = [
    {
      icon: Lock,
      title: "AES Encryption",
      description: "Military-grade 256-bit encryption"
    },
    {
      icon: Eye,
      title: "LSB Steganography",
      description: "Advanced hiding techniques"
    },
    {
      icon: Zap,
      title: "ML Detection",
      description: "AI-powered threat detection"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-matrix-bg opacity-20" />
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-green-400 to-blue-500 rounded-full blur-xl opacity-20 animate-pulse" />
      <div className="absolute top-40 right-20 w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-xl opacity-20 animate-pulse delay-1000" />
      <div className="absolute bottom-20 left-1/3 w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-xl opacity-20 animate-pulse delay-2000" />

      <Navbar />

      <div className="relative z-10 pt-20">
        {/* Hero Section */}
        <div className="container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            {/* Main Title */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <div className="flex items-center justify-center gap-4 mb-6">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="p-4 rounded-full bg-gradient-to-r from-green-400 to-blue-500 shadow-2xl shadow-green-400/50"
                >
                  <Shield className="h-12 w-12 text-white" />
                </motion.div>
                <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                  Stego Secure
                </h1>
              </div>
              
              <h2 className="text-2xl md:text-3xl font-semibold text-white/90 mb-4">
                Advanced Steganography & ML Detection Platform
              </h2>
              
              <p className="text-lg text-white/70 mb-8">
                AES Encryption • LSB Steganography • Machine Learning Detection
              </p>
            </motion.div>

            {/* Feature Cards */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group"
                >
                  <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-green-400/50 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-green-400/20">
                    <CardContent className="p-6 text-center">
                      <div className="p-3 rounded-full bg-gradient-to-r from-green-400 to-blue-500 w-fit mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <feature.icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                      <p className="text-white/70">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button
                onClick={() => signIn("google", { callbackUrl: '/home' })}
                size="lg"
                className="bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-green-400/50 transition-all duration-300 group"
              >
                <Github className="mr-2 h-5 w-5" />
                Sign in with Google
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button
                onClick={() => signIn("github", { callbackUrl: '/home' })}
                variant="outline"
                size="lg"
                className="border-white/20 text-white hover:bg-white/10 hover:border-green-400 px-8 py-3 text-lg font-semibold backdrop-blur-sm"
              >
                <Github className="mr-2 h-5 w-5" />
                Sign in with GitHub
              </Button>
            </motion.div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="mt-16 text-center"
            >
              <p className="text-white/60 text-sm mb-4">
                Secure • Private • Intelligent
              </p>
              <div className="flex items-center justify-center gap-2 text-white/40 text-xs">
                <Sparkles className="h-4 w-4" />
                <span>Powered by Advanced Machine Learning</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="relative block w-full h-16"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
              className="fill-slate-800"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}