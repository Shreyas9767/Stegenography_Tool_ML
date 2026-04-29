"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Unlock, Loader2, Key, Copy, Check, Shield, AlertTriangle, CheckCircle2 } from "lucide-react"

interface DecodeFormProps {
    selectedImage: File | null
    onDecode: (password: string) => Promise<void>
    isProcessing: boolean
    decodedMessage: string | null
    detectionResult: { status: string; confidence: number } | null
}

export function DecodeForm({ 
  selectedImage, 
  onDecode, 
  isProcessing, 
  decodedMessage, 
  detectionResult 
}: DecodeFormProps) {
  const [password, setPassword] = useState("")
  const [copied, setCopied] = useState(false)
  const [progress, setProgress] = useState(0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedImage) return
    
    setProgress(20)
    setTimeout(() => setProgress(60), 500)
    setTimeout(() => setProgress(90), 1000)
    
    await onDecode(password)
    
    if (decodedMessage || detectionResult) {
      setProgress(100)
      setTimeout(() => setProgress(0), 2000)
    }
  }

    const handleCopy = async () => {
        if (!decodedMessage) return

        await navigator.clipboard.writeText(decodedMessage)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <Card className="cyber-border cyber-glow">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 cyber-text-green">
                    <Unlock className="h-5 w-5" />
                    Decode Message
                </CardTitle>
                <CardDescription>
                    Extract and decrypt hidden message from steganographic image
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium cyber-text-green flex items-center gap-2">
                            <Key className="h-4 w-4" />
                            Decryption Password
                        </label>
                        <Input
                            type="password"
                            placeholder="Enter decryption password..."
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="font-mono"
                        />
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                Use the same password that was used for encoding
              </p>
              {password && (
                <Badge variant="success" className="text-xs">
                  Key Entered
                </Badge>
              )}
            </div>
                    </div>

                    <Button
                        type="submit"
                        variant="cyber"
                        disabled={!selectedImage || isProcessing}
                        className="w-full"
                    >
                        {isProcessing ? (
                            <>
                                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                Decoding...
                            </>
                        ) : (
                            <>
                                <Unlock className="h-4 w-4 mr-2" />
                                Decode & Decrypt
                            </>
                        )}
                    </Button>
        </form>

        {isProcessing && (
          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin cyber-text-blue" />
              <span className="text-sm font-medium">Analyzing image...</span>
            </div>
            <Progress value={progress} className="w-full" />
            <p className="text-xs text-muted-foreground text-center">
              Running ML detection and extracting hidden data
            </p>
          </div>
        )}

        {detectionResult && (
          <Alert variant={detectionResult.status === 'Suspicious' ? 'warning' : 'success'} className="mt-6">
            <div className="flex items-center gap-2">
              {detectionResult.status === 'Suspicious' ? (
                <AlertTriangle className="h-4 w-4" />
              ) : (
                <Shield className="h-4 w-4" />
              )}
              <AlertTitle className="flex items-center gap-2">
                ML Detection Result
                <Badge variant={detectionResult.status === 'Suspicious' ? 'warning' : 'success'}>
                  {detectionResult.status}
                </Badge>
              </AlertTitle>
            </div>
            <AlertDescription className="mt-3 space-y-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Detection Confidence</span>
                  <span className="font-medium">{detectionResult.confidence.toFixed(1)}%</span>
                </div>
                <Progress 
                  value={detectionResult.confidence} 
                  className={`w-full ${detectionResult.status === 'Suspicious' ? 'text-accent' : 'text-primary'}`}
                />
              </div>
              <p className="text-sm">
                {detectionResult.status === 'Suspicious' 
                  ? 'This image shows signs of containing hidden data. Steganographic content detected.'
                  : 'This image appears to be clean with no obvious signs of hidden content.'
                }
              </p>
            </AlertDescription>
          </Alert>
                )}

        {decodedMessage && (
          <Alert variant="success" className="mt-6">
            <CheckCircle2 className="h-4 w-4" />
            <AlertTitle className="flex items-center justify-between">
              <span>Decoded Message</span>
              <Button 
                size="sm" 
                variant="outline"
                onClick={handleCopy}
                className="cyber-border h-8"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 mr-1" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3 mr-1" />
                    Copy
                  </>
                )}
              </Button>
            </AlertTitle>
            <AlertDescription className="mt-3">
              <Textarea
                value={decodedMessage}
                readOnly
                className="min-h-[100px] font-mono bg-background/50 border-0 p-0 resize-none focus-visible:ring-0"
              />
              <div className="flex items-center justify-between mt-2 pt-2 border-t">
                <p className="text-xs text-muted-foreground">
                  Message successfully decrypted from steganographic image
                </p>
                <Badge variant="success" className="text-xs">
                  {decodedMessage.length} characters
                </Badge>
              </div>
            </AlertDescription>
          </Alert>
        )}
            </CardContent>
        </Card>
    )
}
