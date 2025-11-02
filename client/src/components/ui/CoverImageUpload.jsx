import { useRef, useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Upload, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CoverImageUpload({ title, value, onChange }) {
  const [preview, setPreview] = useState(null)
  const fileInputRef = useRef(null)

  // Clean up preview URL when component unmounts or value changes
  useEffect(() => {
    console.log("preview: ", preview);
    return () => {

      if (preview) {
        URL.revokeObjectURL(preview)
      }
    }
  }, [preview])

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.match(/^image\/(png|jpeg|jpg)$/)) {
      alert('Please upload a PNG or JPG image')
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be less than 5MB')
      return
    }

    console.log('File selected:', file.name, file.type, file.size)

    // Clean up old preview
    if (preview) {
      URL.revokeObjectURL(preview)
    }

    // Create preview URL
    const previewUrl = URL.createObjectURL(file)
    setPreview(previewUrl)
    
    // Pass the file object to parent
    onChange(file)
  }
  
  const handleRemove = () => {
    if (preview) {
      URL.revokeObjectURL(preview)
    }
    setPreview(null)
    onChange(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  // If value is cleared from parent, clear preview
  useEffect(() => {
    if (!value && preview) {
      URL.revokeObjectURL(preview)
      setPreview(null)
    }
  }, [value])

  return (
    <div className="space-y-2">
      <Label>{title}</Label>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/jpg"
        onChange={handleFileChange}
        className="hidden"
        data-testid="input-file"
      />
      
      {preview ? (
        <Card className="relative overflow-hidden">
          <img
            src={preview}
            alt="Cover preview"
            className="w-full aspect-video object-cover"
          />
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2"
            onClick={handleRemove}
            data-testid="button-remove-image"
          >
            <X className="h-4 w-4" />
          </Button>
        </Card>
      ) : (
        <Card
          className="border-2 border-dashed hover:border-primary transition-colors cursor-pointer"
          onClick={handleClick}
          data-testid="card-upload"
        >
          <div className="aspect-video flex flex-col items-center justify-center gap-2 text-muted-foreground">
            <Upload className="h-12 w-12" />
            <p className="text-sm font-medium">Click to upload cover image</p>
            <p className="text-xs">PNG or JPG (max 5MB)</p>
          </div>
        </Card>
      )}
    </div>
  )
}