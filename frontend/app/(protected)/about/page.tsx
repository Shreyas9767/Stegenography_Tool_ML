"use client"

import { motion } from "framer-motion"
import { Users, Github, Linkedin, Mail, GraduationCap, Code, Shield, Brain } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Navbar } from "@/components/navbar"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Shreyas Mohire",
      role: "Lead Developer & Project Manager",
      bio: "Full-stack developer with expertise in cybersecurity and machine learning. Passionate about creating secure digital solutions.",
      image: "/api/placeholder/200/200",
      github: "https://github.com/shreyasmohire",
      linkedin: "https://linkedin.com/in/shreyasmohire",
      skills: ["React", "Node.js", "Python", "Cybersecurity"]
    },
    {
      name: "Anurag Arote",
      role: "ML Engineer & Security Specialist",
      bio: "Machine learning expert specializing in computer vision and threat detection algorithms. Focused on AI-powered security solutions.",
      image: "/api/placeholder/200/200",
      github: "https://github.com/priyasharma",
      linkedin: "https://linkedin.com/in/priyasharma",
      skills: ["Python", "TensorFlow", "Computer Vision", "ML"]
    },
    {
      name: "Amit Gupta",
      role: "Frontend Developer & UI/UX Designer",
      bio: "Creative developer with a passion for user experience and modern web technologies. Designs intuitive interfaces for complex systems.",
      image: "/api/placeholder/200/200",
      github: "https://github.com/arjunpatel",
      linkedin: "https://linkedin.com/in/arjunpatel",
      skills: ["React", "TypeScript", "Figma", "UI/UX"]
    },
    {
      name: "Rohit Mahashetty",
      role: "Backend Developer & Database Specialist",
      bio: "Backend systems expert with deep knowledge of database design and API development. Ensures scalable and secure server architecture.",
      image: "/api/placeholder/200/200",
      github: "https://github.com/snehagupta",
      linkedin: "https://linkedin.com/in/snehagupta",
      skills: ["Node.js", "PostgreSQL", "MongoDB", "API Design"]
    },
    {
      name: "Rahul Kumar",
      role: "DevOps Engineer & Security Analyst",
      bio: "Infrastructure specialist focused on deployment automation and security monitoring. Ensures reliable and secure system operations.",
      image: "/api/placeholder/200/200",
      github: "https://github.com/rahulkumar",
      linkedin: "https://linkedin.com/in/rahulkumar",
      skills: ["Docker", "AWS", "Security", "DevOps"]
    }
  ]

  const achievements = [
    {
      icon: Shield,
      title: "Security First",
      description: "Implemented industry-standard security protocols"
    },
    {
      icon: Brain,
      title: "AI Innovation",
      description: "Developed cutting-edge ML detection algorithms"
    },
    {
      icon: Code,
      title: "Open Source",
      description: "Contributing to the cybersecurity community"
    },
    {
      icon: GraduationCap,
      title: "Academic Excellence",
      description: "Computer Science students at LR Tiwari College"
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
                <Users className="h-8 w-8 text-white" />
              </motion.div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                Meet the Team
              </h1>
            </div>
            
            <p className="text-xl text-white/80 mb-6">
              We are Computer Science students from LR Tiwari College of Engineering, 
              passionate about cybersecurity and innovative technology solutions.
            </p>
            
            <div className="flex items-center justify-center gap-2 text-white/60">
              <GraduationCap className="h-5 w-5" />
              <span>LR Tiwari College of Engineering</span>
            </div>
          </motion.div>

          {/* Team Members */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group"
              >
                <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-green-400/50 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-green-400/20 h-full">
                  <CardHeader className="text-center pb-4">
                    <div className="flex justify-center mb-4">
                      <Avatar className="h-24 w-24 border-2 border-green-400/50">
                        <AvatarImage src={member.image} alt={member.name} />
                        <AvatarFallback className="bg-gradient-to-r from-green-400 to-blue-500 text-white text-lg font-semibold">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                    </div>
                    <CardTitle className="text-white text-xl mb-2">{member.name}</CardTitle>
                    <CardDescription className="text-green-400 font-medium">
                      {member.role}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-white/70 mb-4 text-sm leading-relaxed">
                      {member.bio}
                    </p>
                    
                    <div className="flex flex-wrap gap-1 justify-center mb-4">
                      {member.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs bg-white/10 text-white/80 border-white/20">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex justify-center gap-3">
                      <motion.a
                        href={member.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 rounded-full bg-white/10 hover:bg-green-400/20 transition-colors"
                      >
                        <Github className="h-4 w-4 text-white" />
                      </motion.a>
                      <motion.a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 rounded-full bg-white/10 hover:bg-blue-400/20 transition-colors"
                      >
                        <Linkedin className="h-4 w-4 text-white" />
                      </motion.a>
                      <motion.a
                        href={`mailto:${member.name.toLowerCase().replace(' ', '.')}@example.com`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 rounded-full bg-white/10 hover:bg-purple-400/20 transition-colors"
                      >
                        <Mail className="h-4 w-4 text-white" />
                      </motion.a>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Achievements Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-16"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Our Achievements</h2>
              <p className="text-lg text-white/70 max-w-2xl mx-auto">
                What we've accomplished together in our journey to create secure digital solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-purple-400/50 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-purple-400/20 h-full">
                    <CardHeader className="text-center">
                      <div className="p-4 rounded-full bg-gradient-to-r from-purple-400 to-violet-500 w-fit mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <achievement.icon className="h-8 w-8 text-white" />
                      </div>
                      <CardTitle className="text-white text-lg">{achievement.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-white/70 text-center">
                        {achievement.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="text-center"
          >
            <Card className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border-green-400/20 backdrop-blur-sm max-w-2xl mx-auto">
              <CardContent className="p-8">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Users className="h-8 w-8 text-green-400" />
                  <h3 className="text-2xl font-bold text-white">Want to Connect?</h3>
                </div>
                <p className="text-white/80 mb-6">
                  We're always excited to meet fellow developers, security enthusiasts, and potential collaborators.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <a href="/contact" className="inline-block">
                      <button className="bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-green-400/50 transition-all duration-300">
                        Get in Touch
                      </button>
                    </a>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <a href="https://github.com/stego-secure" target="_blank" rel="noopener noreferrer" className="inline-block">
                      <button className="border border-white/20 text-white hover:bg-white/10 px-6 py-3 rounded-lg font-semibold backdrop-blur-sm transition-all duration-300">
                        View on GitHub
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
