"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { ImageUpload } from "@/components/image-upload"
import { useToast } from "@/hooks/use-toast"
import { Shield, AlertTriangle, CheckCircle2, Brain, ScanLine, Loader2 } from "lucide-react"

export default function SteganalysisPage() {
  const [image, setImage] = useState<File | null>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [result, setResult] = useState<{ status: "safe" | "unsafe"; confidence: number } | null>(null)
  const { toast } = useToast()

  const handleScan = async () => {
    if (!image) return

    setIsScanning(true)
    setResult(null)

    try {
      const formData = new FormData()
      formData.append("image", image)
      // For pure analysis we don't need a real password; backend will still run detection.
      formData.append("password", "analysis-only")

      const response = await fetch("/api/decode", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || "Scan failed")
      }

      const data = await response.json()
      const suspicious = data.detection?.suspicious ?? false
      const confidence = (data.detection?.confidence ?? 0.5) * 100

      const status = suspicious ? "unsafe" : "safe"
      setResult({ status, confidence })

      toast({
        title: status === "unsafe" ? "Stego Image Detected" : "Image Appears Safe",
        description:
          status === "unsafe"
            ? `ML model flagged this image as stego with ${confidence.toFixed(1)}% confidence.`
            : `ML model considers this image safe with ${confidence.toFixed(1)}% confidence.`,
        variant: status === "unsafe" ? "warning" : "success",
      })
    } catch (error) {
      console.error("Steganalysis scan failed:", error)
      toast({
        title: "Scan Failed",
        description: "Unable to analyze image. Ensure the backend is running on port 5000.",
        variant: "destructive",
      })
    } finally {
      setIsScanning(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navbar />

      <div className="pt-20">
        <div className="container mx-auto px-4 py-8 space-y-8">
          <header className="text-center space-y-3">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="p-3 rounded-full bg-gradient-to-r from-green-400 to-blue-500 shadow-lg shadow-green-400/50">
                <Shield className="h-7 w-7 text-white" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                Steganalysis Scanner
              </h1>
            </div>
            <p className="text-white/80 max-w-2xl mx-auto">
              Upload any image and let our ML-powered steganalysis engine determine whether it&apos;s a{" "}
              <span className="text-green-400 font-semibold">normal / safe</span> image or a{" "}
              <span className="text-red-400 font-semibold">stego / unsafe</span> one.
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                  <div>
                    <CardTitle className="text-white">Image Steganalysis</CardTitle>
                    <CardDescription className="text-white/70">
                      ML model based on ResNet50 analyzes pixel patterns for hidden content.
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="border-blue-400/40 text-blue-400 flex items-center gap-1">
                    <Brain className="h-3 w-3" />
                    ML Detection
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ImageUpload
                    onImageSelect={setImage}
                    selectedImage={image}
                    title="Upload Image to Scan"
                    description="Supported formats: JPG, PNG and other common image types"
                  />

                  <button
                    onClick={handleScan}
                    disabled={!image || isScanning}
                    className="inline-flex items-center justify-center rounded-md bg-gradient-to-r from-green-400 to-blue-500 px-6 py-2.5 text-sm font-medium text-white shadow-md shadow-green-400/40 hover:from-green-500 hover:to-blue-600 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                  >
                    {isScanning ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Scanning image…
                      </>
                    ) : (
                      <>
                        <ScanLine className="mr-2 h-4 w-4" />
                        Run Steganalysis
                      </>
                    )}
                  </button>
                </CardContent>
              </Card>

              <Alert className="bg-orange-500/10 border-orange-500/20">
                <AlertTriangle className="h-4 w-4 text-orange-400" />
                <AlertDescription className="text-white/80">
                  <span className="font-semibold text-orange-400">Disclaimer:</span> This ML model is trained for
                  educational and research purposes and should not be used as a sole decision point in production
                  security workflows.
                </AlertDescription>
              </Alert>
            </div>

            <div className="space-y-4">
              <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <ScanLine className="h-5 w-5 text-blue-400" />
                    Scan Result
                  </CardTitle>
                  <CardDescription className="text-white/70">
                    Real-time ML classification of the uploaded image.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {result ? (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-3 rounded-full ${
                            result.status === "unsafe"
                              ? "bg-red-500/20 border border-red-500/40"
                              : "bg-green-500/20 border border-green-500/40"
                          }`}
                        >
                          {result.status === "unsafe" ? (
                            <AlertTriangle className="h-6 w-6 text-red-400" />
                          ) : (
                            <CheckCircle2 className="h-6 w-6 text-green-400" />
                          )}
                        </div>
                        <div>
                          <p
                            className={`text-lg font-semibold ${
                              result.status === "unsafe" ? "text-red-400" : "text-green-400"
                            }`}
                          >
                            {result.status === "unsafe" ? "Stego / Unsafe Image" : "Normal / Safe Image"}
                          </p>
                          <p className="text-sm text-white/70">
                            Confidence: <span className="font-mono">{result.confidence.toFixed(1)}%</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-white/60">
                      No scan has been run yet. Upload an image and click <span className="font-semibold">Run
                      Steganalysis</span> to see results here.
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

