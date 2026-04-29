"use client"

import { motion } from "framer-motion"
import { Shield, Lock, Eye, Zap, Database, AlertTriangle, ArrowRight, CheckCircle, Users, Globe, Cpu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navbar } from "@/components/navbar"
import Link from "next/link"

export default function HomePage() {
  const features = [
    {
      icon: Lock,
      title: "AES Encryption",
      description: "Military-grade 256-bit encryption ensures your data remains secure",
      badge: "256-bit",
      color: "from-green-400 to-emerald-500"
    },
    {
      icon: Eye,
      title: "LSB Steganography",
      description: "Advanced hiding techniques that make messages invisible to the naked eye",
      badge: "Invisible",
      color: "from-blue-400 to-cyan-500"
    },
    {
      icon: Database,
      title: "Multi-format Support",
      description: "Supports JPG, PNG, BMP, and other popular image formats",
      badge: "5 types",
      color: "from-purple-400 to-violet-500"
    },
    {
      icon: Users,
      title: "Character Limit",
      description: "Hide up to 5000 characters of text in your images",
      badge: "5000 chars",
      color: "from-pink-400 to-rose-500"
    },
    {
      icon: Cpu,
      title: "ML Detection",
      description: "AI-powered detection identifies malicious code before download",
      badge: "AI-powered",
      color: "from-orange-400 to-red-500"
    },
    {
      icon: Globe,
      title: "Browser Extension",
      description: "Secure extension system with pre-scanning capabilities",
      badge: "Secure",
      color: "from-teal-400 to-green-500"
    }
  ]

  const benefits = [
    "Secure image communication",
    "Intelligent threat detection",
    "User-friendly interface",
    "Real-time processing",
    "Cross-platform compatibility",
    "Privacy-focused design"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-matrix-bg opacity-20" />

      <Navbar />

      <div className="pt-20">
        {/* Hero Section */}
        <div className="container mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="p-3 rounded-full bg-gradient-to-r from-green-400 to-blue-500 shadow-lg shadow-green-400/50"
              >
                <Shield className="h-8 w-8 text-white" />
              </motion.div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                Welcome to Stego Secure
              </h1>
            </div>
            
            <p className="text-xl text-white/80 mb-6 max-w-3xl mx-auto">
              Empowering users to exchange digital media securely using advanced cryptography and steganography. 
              Ensure safer photo downloads using intelligent ML detection and encryption.
            </p>
            
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Badge variant="secondary" className="bg-white/10 text-white border-white/20 hover:bg-green-400/20">
                    <CheckCircle className="mr-1 h-3 w-3 text-green-400" />
                    {benefit}
                  </Badge>
                </motion.div>
              ))}
            </div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/app">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-green-400/50 transition-all duration-300 group"
                >
                  Try Stego Tool
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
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
                <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-green-400/50 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-green-400/20 h-full">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className={`p-3 rounded-full bg-gradient-to-r ${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                        <feature.icon className="h-6 w-6 text-white" />
                      </div>
                      <Badge variant="outline" className="text-xs border-white/20 text-white/80">
                        {feature.badge}
                      </Badge>
                    </div>
                    <CardTitle className="text-white text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-white/70">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Security Notice */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <Card className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border-orange-500/20 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-full bg-orange-500/20">
                    <AlertTriangle className="h-6 w-6 text-orange-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Security Notice</h3>
                    <p className="text-white/80">
                      This is a demonstration tool designed for educational and research purposes. 
                      While we implement industry-standard security measures, please do not use this 
                      platform with highly sensitive data in production environments. Always follow 
                      best practices for data security and consider additional encryption layers for 
                      critical information.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
