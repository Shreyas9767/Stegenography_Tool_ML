"use client"

import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Upload, Image as ImageIcon, Shield, AlertTriangle, FileImage, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface ImageUploadProps {
    onImageSelect: (file: File) => void
    selectedImage: File | null
    title: string
    description: string
    accept?: string
}

const SUPPORTED_FORMATS = ['.png', '.jpg', '.jpeg', '.bmp', '.webp', '.gif']

export function ImageUpload({ onImageSelect, selectedImage, title, description, accept = "image/*" }: ImageUploadProps) {
    const [dragActive, setDragActive] = useState(false)
    const [preview, setPreview] = useState<string | null>(null)

    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true)
        } else if (e.type === "dragleave") {
            setDragActive(false)
        }
    }, [])

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(false)

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileSelect(e.dataTransfer.files[0])
        }
    }, [])

    const handleFileSelect = (file: File) => {
        const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase()

        if (!SUPPORTED_FORMATS.includes(fileExtension)) {
            alert(`Unsupported format. Please use: ${SUPPORTED_FORMATS.join(', ')}`)
            return
        }

        const reader = new FileReader()
        reader.onload = (e) => {
            setPreview(e.target?.result as string)
            onImageSelect(file)
        }
        reader.readAsDataURL(file)
    }

    const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleFileSelect(e.target.files[0])
        }
    }

    return (
        <Card className="cyber-border cyber-glow">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 cyber-text-green">
                    <Shield className="h-5 w-5" />
                    {title}
                </CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
                <div
                    className={cn(
                        "relative border-2 border-dashed rounded-lg p-6 transition-colors",
                        dragActive
                            ? "border-primary bg-primary/5 cyber-glow"
                            : "border-border hover:border-primary/50",
                        "cursor-pointer"
                    )}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    onClick={() => document.getElementById(`file-upload-${title.replace(/\s+/g, '-').toLowerCase()}`)?.click()}
                >
                    <Input
                        id={`file-upload-${title.replace(/\s+/g, '-').toLowerCase()}`}
                        type="file"
                        accept={accept}
                        onChange={handleFileInputChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />

                    {preview ? (
                        <div className="space-y-4">
                            <div className="relative w-full max-w-md mx-auto">
                                <img
                                    src={preview}
                                    alt="Selected image"
                                    className="w-full h-auto rounded-lg border cyber-border"
                                />
                                <div className="absolute top-2 right-2 bg-primary/20 backdrop-blur-sm rounded-full p-2">
                                    <ImageIcon className="h-4 w-4 cyber-text-green" />
                                </div>
                            </div>
              <div className="text-center space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle className="h-4 w-4 cyber-text-green" />
                  <p className="text-sm font-medium cyber-text-green">{selectedImage?.name}</p>
                </div>
                <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                  <span>{selectedImage && (selectedImage.size / 1024 / 1024).toFixed(2)} MB</span>
                  <Badge variant="success" className="text-xs">
                    {selectedImage?.type.split('/')[1]?.toUpperCase()}
                  </Badge>
                </div>
              </div>
                        </div>
                    ) : (
                        <div className="text-center space-y-4">
                            <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center cyber-glow">
                                <Upload className="h-6 w-6 cyber-text-green" />
                            </div>
                            <div>
                                <p className="text-sm font-medium">Drop image here or click to browse</p>
                                <p className="text-xs text-muted-foreground mt-1">
                                    Supports: PNG, JPG, BMP, WEBP, GIF
                                </p>
                            </div>
                        </div>
                    )}
                </div>

        <Alert variant="warning" className="mt-4">
          <Shield className="h-4 w-4" />
          <AlertDescription>
            <span className="font-medium">Security Notice:</span> Images are processed with AES encryption and analyzed by ML detection algorithms for maximum security.
          </AlertDescription>
        </Alert>
        
        <div className="mt-3 flex flex-wrap gap-2">
          {SUPPORTED_FORMATS.map((format) => (
            <Badge key={format} variant="outline" className="text-xs">
              {format.toUpperCase()}
            </Badge>
          ))}
        </div>
            </CardContent>
        </Card>
    )
}
