"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Lock, Download, Loader2, Key, CheckCircle2, AlertCircle } from "lucide-react"

interface EncodeFormProps {
    selectedImage: File | null
    onEncode: (message: string, password: string) => Promise<void>
    isProcessing: boolean
    encodedImage: string | null
}

export function EncodeForm({ selectedImage, onEncode, isProcessing, encodedImage }: EncodeFormProps) {
  const [message, setMessage] = useState("")
  const [password, setPassword] = useState("")
  const [progress, setProgress] = useState(0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedImage || !message.trim()) return
    
    setProgress(25)
    setTimeout(() => setProgress(50), 500)
    setTimeout(() => setProgress(75), 1000)
    
    await onEncode(message, password)
    
    if (encodedImage) {
      setProgress(100)
      setTimeout(() => setProgress(0), 2000)
    }
  }

    const handleDownload = () => {
        if (!encodedImage) return

        const link = document.createElement('a')
        link.href = encodedImage
        link.download = 'stego-image.png'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }

    return (
        <Card className="cyber-border cyber-glow">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 cyber-text-green">
                    <Lock className="h-5 w-5" />
                    Encode Message
                </CardTitle>
                <CardDescription>
                    Embed encrypted message into image using AES + LSB steganography
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium cyber-text-green">Secret Message</label>
                        <Textarea
                            placeholder="Enter your secret message here..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="min-h-[100px] font-mono"
                            maxLength={5000}
                        />
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                {message.length}/5000 characters
              </p>
              {message.length > 0 && (
                <Badge variant={message.length > 4000 ? "warning" : "success"} className="text-xs">
                  {message.length > 4000 ? "Near Limit" : "Good"}
                </Badge>
              )}
            </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium cyber-text-green flex items-center gap-2">
                            <Key className="h-4 w-4" />
                            Encryption Password
                        </label>
                        <Input
                            type="password"
                            placeholder="Enter AES encryption password..."
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="font-mono"
                        />
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                Leave empty for default encryption key
              </p>
              {password && (
                <Badge variant="success" className="text-xs">
                  Custom Key
                </Badge>
              )}
            </div>
                    </div>

                    <div className="flex gap-3">
                        <Button
                            type="submit"
                            variant="cyber"
                            disabled={!selectedImage || !message.trim() || isProcessing}
                            className="flex-1"
                        >
                            {isProcessing ? (
                                <>
                                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                    Encoding...
                                </>
                            ) : (
                                <>
                                    <Lock className="h-4 w-4 mr-2" />
                                    Encode & Encrypt
                                </>
                            )}
                        </Button>

                        {encodedImage && (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={handleDownload}
                                className="cyber-border"
                            >
                                <Download className="h-4 w-4 mr-2" />
                                Download
                            </Button>
                        )}
                    </div>
        </form>

        {isProcessing && (
          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin cyber-text-green" />
              <span className="text-sm font-medium">Processing steganography...</span>
            </div>
            <Progress value={progress} className="w-full" />
            <p className="text-xs text-muted-foreground text-center">
              Encrypting message and embedding into image pixels
            </p>
          </div>
        )}

        {encodedImage && (
          <Alert variant="success" className="mt-6">
            <CheckCircle2 className="h-4 w-4" />
            <AlertTitle>Encoding Complete</AlertTitle>
            <AlertDescription className="mt-2">
                        <div className="w-full max-w-sm mx-auto">
                            <img
                                src={encodedImage}
                                alt="Encoded image"
                                className="w-full h-auto rounded-lg border cyber-border"
                            />
                        </div>
              <p className="text-sm mt-2">
                Message successfully embedded with AES encryption. You can now download the steganographic image.
              </p>
            </AlertDescription>
          </Alert>
                )}
            </CardContent>
        </Card>
    )
}
