"use client"

import { motion } from "framer-motion"
import { Shield, Target, Eye, Brain, Lock, Globe, Zap, Users } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"

export default function AimPage() {
  const missionPoints = [
    {
      icon: Shield,
      title: "Secure Communication",
      description: "Enable users to exchange digital media securely using advanced cryptography and steganography techniques."
    },
    {
      icon: Eye,
      title: "Invisible Protection",
      description: "Implement sophisticated hiding mechanisms that make sensitive data invisible to unauthorized access."
    },
    {
      icon: Lock,
      title: "Military-Grade Security",
      description: "Utilize AES-256 encryption and other industry-standard security protocols for maximum protection."
    }
  ]

  const visionPoints = [
    {
      icon: Globe,
      title: "Global Security",
      description: "Create a safer digital world where image-based communication is both intelligent and trusted."
    },
    {
      icon: Brain,
      title: "AI-Powered Detection",
      description: "Leverage machine learning to detect and prevent malicious content before it reaches users."
    },
    {
      icon: Zap,
      title: "Real-Time Processing",
      description: "Provide instant analysis and protection without compromising user experience or performance."
    }
  ]

  const values = [
    {
      icon: Users,
      title: "User-Centric Design",
      description: "We prioritize user experience while maintaining the highest security standards."
    },
    {
      icon: Target,
      title: "Continuous Innovation",
      description: "We constantly evolve our technology to stay ahead of emerging threats."
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "User privacy and data protection are at the core of everything we build."
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-matrix-bg opacity-20" />
      
      <Navbar />

      <div className="pt-20">
        <div className="container mx-auto px-4 py-16">
          {/* Header */}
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
                <Target className="h-8 w-8 text-white" />
              </motion.div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                Our Mission & Vision
              </h1>
            </div>
            
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              We are committed to revolutionizing digital security through innovative steganography 
              and machine learning technologies that protect users in an increasingly connected world.
            </p>
          </motion.div>

          {/* Mission Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-16"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
              <p className="text-lg text-white/70 max-w-2xl mx-auto">
                Empowering users to exchange digital media securely using advanced cryptography and steganography.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {missionPoints.map((point, index) => (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-green-400/50 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-green-400/20 h-full">
                    <CardHeader className="text-center">
                      <div className="p-4 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 w-fit mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <point.icon className="h-8 w-8 text-white" />
                      </div>
                      <CardTitle className="text-white text-xl">{point.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-white/70 text-center">
                        {point.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Vision Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-16"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Our Vision</h2>
              <p className="text-lg text-white/70 max-w-2xl mx-auto">
                A safer digital world where image-based communication is both intelligent and trusted.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {visionPoints.map((point, index) => (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-blue-400/50 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-blue-400/20 h-full">
                    <CardHeader className="text-center">
                      <div className="p-4 rounded-full bg-gradient-to-r from-blue-400 to-cyan-500 w-fit mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <point.icon className="h-8 w-8 text-white" />
                      </div>
                      <CardTitle className="text-white text-xl">{point.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-white/70 text-center">
                        {point.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Values Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Our Values</h2>
              <p className="text-lg text-white/70 max-w-2xl mx-auto">
                The principles that guide our development and drive our commitment to excellence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-purple-400/50 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-purple-400/20 h-full">
                    <CardHeader className="text-center">
                      <div className="p-4 rounded-full bg-gradient-to-r from-purple-400 to-violet-500 w-fit mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <value.icon className="h-8 w-8 text-white" />
                      </div>
                      <CardTitle className="text-white text-xl">{value.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-white/70 text-center">
                        {value.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="text-center mt-16"
          >
            <Card className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border-green-400/20 backdrop-blur-sm max-w-2xl mx-auto">
              <CardContent className="p-8">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Shield className="h-8 w-8 text-green-400" />
                  <h3 className="text-2xl font-bold text-white">Ready to Experience Secure Communication?</h3>
                </div>
                <p className="text-white/80 mb-6">
                  Join thousands of users who trust Stego Secure for their digital security needs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <a href="/app" className="inline-block">
                      <button className="bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-green-400/50 transition-all duration-300">
                        Try Our Tool
                      </button>
                    </a>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <a href="/about" className="inline-block">
                      <button className="border border-white/20 text-white hover:bg-white/10 px-6 py-3 rounded-lg font-semibold backdrop-blur-sm transition-all duration-300">
                        Learn More
                      </button>
                    </a>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
