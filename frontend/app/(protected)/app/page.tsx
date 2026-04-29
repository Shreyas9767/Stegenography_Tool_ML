"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { ImageUpload } from "@/components/image-upload"
import { EncodeForm } from "@/components/encode-form"
import { DecodeForm } from "@/components/decode-form"
import { useToast } from "@/hooks/use-toast"
import { Shield, Lock, Unlock, Eye, Github, Zap, Database, AlertTriangle } from "lucide-react"
import { Navbar } from "@/components/navbar"

export default function StegoToolPage() {
  const [encodeImage, setEncodeImage] = useState<File | null>(null)
  const [decodeImage, setDecodeImage] = useState<File | null>(null)
  const [isEncoding, setIsEncoding] = useState(false)
  const [isDecoding, setIsDecoding] = useState(false)
  const [encodedImage, setEncodedImage] = useState<string | null>(null)
  const [decodedMessage, setDecodedMessage] = useState<string | null>(null)
  const [detectionResult, setDetectionResult] = useState<{ status: string; confidence: number } | null>(null)
  const { toast } = useToast()

  const handleEncode = async (message: string, password: string) => {
    if (!encodeImage) return

    setIsEncoding(true)
    setEncodedImage(null)

    try {
      const formData = new FormData()
      formData.append('image', encodeImage)
      formData.append('message', message)
      formData.append('password', password || 'default-key')

      const response = await fetch('/api/encode', {
        method: 'POST',
        body: formData
      })

      if (response.ok) {
        const blob = await response.blob()
        const imageUrl = URL.createObjectURL(blob)
        setEncodedImage(imageUrl)
        toast({
          title: "Encoding Successful! 🎉",
          description: "Your message has been successfully encrypted and hidden in the image.",
          variant: "success"
        })
      } else {
        const errorData = await response.json()
        toast({
          title: "Encoding Failed",
          description: errorData.error || 'Unknown error occurred during encoding',
          variant: "destructive"
        })
      }
    } catch (error) {
      console.error('Encoding failed:', error)
      toast({
        title: "Network Error",
        description: 'Please ensure the backend server is running on port 5000',
        variant: "destructive"
      })
    }
    setIsEncoding(false)
  }

  const handleDecode = async (password: string) => {
    if (!decodeImage) return

    setIsDecoding(true)
    setDecodedMessage(null)
    setDetectionResult(null)

    try {
      const formData = new FormData()
      formData.append('image', decodeImage)
      formData.append('password', password || 'default-key')

      const response = await fetch('/api/decode', {
        method: 'POST',
        body: formData
      })

      if (response.ok) {
        const result = await response.json()
        setDecodedMessage(result.message)
        const detection = {
          status: result.detection.suspicious ? 'Suspicious' : 'Clean',
          confidence: result.detection.confidence * 100
        }
        setDetectionResult(detection)

        toast({
          title: detection.status === 'Suspicious' ? "Hidden Content Detected! 🔍" : "Analysis Complete ✅",
          description: detection.status === 'Suspicious'
            ? `Steganographic content found with ${detection.confidence.toFixed(1)}% confidence`
            : `Image appears clean with ${detection.confidence.toFixed(1)}% confidence`,
          variant: detection.status === 'Suspicious' ? "warning" : "success"
        })
      } else {
        const errorData = await response.json()
        toast({
          title: "Decoding Failed",
          description: errorData.error || 'Unknown error occurred during decoding',
          variant: "destructive"
        })
      }
    } catch (error) {
      console.error('Decoding failed:', error)
      toast({
        title: "Network Error",
        description: 'Please ensure the backend server is running on port 5000',
        variant: "destructive"
      })
    }
    setIsDecoding(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navbar />
      
      <div className="pt-20">
        <div className="container mx-auto px-4 py-8">
          <header className="mb-12 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 rounded-full bg-gradient-to-r from-green-400 to-blue-500 shadow-lg shadow-green-400/50">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                Stego Secure Tool
              </h1>
            </div>
            <p className="text-xl text-white/80 mb-2">
              Advanced Steganography & ML Detection Platform
            </p>
            <p className="text-sm text-blue-400">
              AES Encryption • LSB Steganography • Machine Learning Detection
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-green-400/50 transition-all duration-300 cursor-pointer group">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-green-400/20 group-hover:bg-green-400/30 transition-colors">
                    <Lock className="h-5 w-5 text-green-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white">AES Encryption</p>
                    <Badge variant="secondary" className="text-xs mt-1 bg-green-400/20 text-green-400">256-bit</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-blue-400/50 transition-all duration-300 cursor-pointer group">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-400/20 group-hover:bg-blue-400/30 transition-colors">
                    <Eye className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white">ML Detection</p>
                    <Badge variant="secondary" className="text-xs mt-1 bg-blue-400/20 text-blue-400">AI-powered</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-purple-400/50 transition-all duration-300 cursor-pointer group">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-purple-400/20 group-hover:bg-purple-400/30 transition-colors">
                    <Database className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white">Multi-Format</p>
                    <Badge variant="secondary" className="text-xs mt-1 bg-purple-400/20 text-purple-400">5 types</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-orange-400/50 transition-all duration-300 cursor-pointer group">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-orange-400/20 group-hover:bg-orange-400/30 transition-colors">
                    <Zap className="h-5 w-5 text-orange-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white">Fast Processing</p>
                    <Badge variant="secondary" className="text-xs mt-1 bg-orange-400/20 text-orange-400">Real-time</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Alert className="mb-6 bg-orange-500/10 border-orange-500/20">
            <AlertTriangle className="h-4 w-4 text-orange-400" />
            <AlertDescription className="text-white/80">
              <span className="font-medium text-orange-400">Security Notice:</span> This is a demonstration tool. Do not use with sensitive data in production environments.
            </AlertDescription>
          </Alert>

          <Tabs defaultValue="encode" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto bg-white/10 border-white/20">
              <TabsTrigger value="encode" className="flex items-center gap-2 text-white data-[state=active]:bg-green-400/20 data-[state=active]:text-green-400">
                <Lock className="h-4 w-4" />
                Encode
              </TabsTrigger>
              <TabsTrigger value="decode" className="flex items-center gap-2 text-white data-[state=active]:bg-blue-400/20 data-[state=active]:text-blue-400">
                <Unlock className="h-4 w-4" />
                Decode
              </TabsTrigger>
            </TabsList>

            <TabsContent value="encode" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ImageUpload
                  onImageSelect={setEncodeImage}
                  selectedImage={encodeImage}
                  title="Select Cover Image"
                  description="Choose an image to hide your secret message"
                />
                <EncodeForm
                  selectedImage={encodeImage}
                  onEncode={handleEncode}
                  isProcessing={isEncoding}
                  encodedImage={encodedImage}
                />
              </div>
            </TabsContent>

            <TabsContent value="decode" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ImageUpload
                  onImageSelect={setDecodeImage}
                  selectedImage={decodeImage}
                  title="Select Stego Image"
                  description="Upload image containing hidden message"
                />
                <DecodeForm
                  selectedImage={decodeImage}
                  onDecode={handleDecode}
                  isProcessing={isDecoding}
                  decodedMessage={decodedMessage}
                  detectionResult={detectionResult}
                />
              </div>
            </TabsContent>
          </Tabs>

          <footer className="mt-16 pt-8 border-t border-white/10 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Shield className="h-5 w-5 text-green-400" />
              <span className="text-sm text-green-400 font-medium">Stego Secure</span>
            </div>
            <p className="text-xs text-white/60">
              Professional steganography tool for cybersecurity applications
            </p>
          </footer>
        </div>
      </div>
    </div>
  )
}
