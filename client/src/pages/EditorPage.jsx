import { useCallback, useContext, useState } from "react"
import Header from "@/components/ui/Header"
import RichTextEditor from "@/components/ui/RichTextEditor"
import CoverImageUpload from "@/components/ui/CoverImageUpload"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Save } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { authorContext } from "./authorContext"
import axios from "axios"

export default function EditorPage() {
  const API = 'http://localhost:5000/api';
  const { toast } = useToast()
  const [title, setTitle] = useState("")
  const [coverImage, setCoverImage] = useState(null) // Now stores File object
  const [content, setContent] = useState("")

  const { isLoggedIn, author } = useContext(authorContext);
  const mockUser = {
    id: '1',
    username: 'johndoe',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
  }

  const handlePublish = async () => {
    if (!title.trim()) {
      toast({
        title: "Title required",
        description: "Please add a title to your post",
        variant: "destructive",
      })
      return
    }
    if (!content.trim()) {
      toast({
        title: "Content Required",
        description: "Please add content for your post",
        variant: "destructive",
      })
      return
    }
    if (!coverImage) {
      toast({
        title: "Cover image required",
        description: "Please upload a cover image",
        variant: "destructive",
      })
      return
    }

    console.log('Publishing post:', { title, coverImage, content })
    console.log('Cover image details:', {
      name: coverImage.name,
      type: coverImage.type,
      size: coverImage.size
    })
    
    try {
      // Create FormData for image upload
      const formData = new FormData()
      formData.append('image', coverImage)
      
      // Debug: Log FormData contents
      console.log('FormData created, sending image...')

      // Upload image
      const ans = await axios.post(
        `${API}/images/store-image`,
        formData,
        { 
          headers: { 
            "Content-Type": "multipart/form-data" 
          } 
        }
      );

      const { imgHash, filePath } = ans.data;
      console.log('Stored image hash:', imgHash);

      toast({
        title: "Image uploaded",
        description: `Image uploaded successfully`,
      });

      // Now send blog post with hash or path
      await axios.post(`${API}/blogs/create-post`, {
        title,
        content,
        coverImage: filePath,
        authorID: author.id
      });

      toast({
        title: "Post published!",
        description: "Your blog post has been published successfully.",
      });

      // Clear form
      setTitle("")
      setCoverImage(null)
      setContent("")

    } catch (err) {
      console.error('Error uploading image or posting blog:', err);

      const description =
        err.response?.data?.message || err.message || "Unknown error";

      toast({
        title: "Error saving image or post!",
        description,
        variant: "destructive",
      });
    }
  }

  return (
    <div className="min-h-screen">
      <Header user={mockUser} onLogout={() => console.log('Logout')} />

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Create New Post</h1>
          <Button onClick={handlePublish} size="lg" data-testid="button-publish">
            <Save className="h-4 w-4 mr-2" />
            Publish
          </Button>
        </div>

        <div className="space-y-8">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="Enter your blog title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-2xl font-semibold h-auto py-3"
              data-testid="input-title"
            />
          </div>

          <CoverImageUpload title={'Upload Cover Image'} value={coverImage} onChange={setCoverImage} />

          <div className="space-y-2">
            <Label>Content</Label>
            <RichTextEditor
              content={content}
              onChange={setContent}
              placeholder="Tell your story..."
            />
          </div>
        </div>
      </main>
    </div>
  )
}