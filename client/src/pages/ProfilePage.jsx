import { useRoute, useLocation } from "wouter"
import Header from "@/components/ui/Header"
import BlogCard from "@/components/ui/BlogCard"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import coverImage1 from '@assets/generated_images/Tech_blog_cover_1_5f7b1f35.png'
import coverImage2 from '@assets/generated_images/Travel_blog_cover_4f057edf.png'
import { useContext, useEffect, useState } from "react"
import { authorContext } from "./authorContext"
import { useToast } from "@/hooks/use-toast.js"
import CoverImageUpload from "@/components/ui/CoverImageUpload"
import { Camera } from "lucide-react"
import axios from "axios"

export default function ProfilePage() {
  const [, params] = useRoute("/profile/:userId")
  const [, navigate] = useLocation()
  const { isLoggedIn, author, setAuthor, API } = useContext(authorContext);
  const { toast } = useToast();
  const [authorPosts, setPost] = useState([]);
  const [profileUser, setProfileUser] = useState({});
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [coverImage, setCoverImage] = useState(null) // Now stores File object
  const [editForm, setEditForm] = useState({
    pen_name: "",
    bio: ""
  });

  useEffect(() => {
    if (!isLoggedIn) return;
    fetchPosts()
    setProfileUser({
      id: author.id || 'author1',
      username: author.user,
      name: author.pen_name,
      avatar: author.avatar,
      bio: author.bio,
      postsCount: author.posts,
      followersCount: author.followerCount,
    });
    setEditForm({
      pen_name: author.pen_name || "",
      bio: author.bio || ""
    });
  }, []);

  useEffect(() => {
    console.log("auth: ", authorPosts);
    setProfileUser(prev => ({
      ...prev,
      postsCount: authorPosts.length
    }));
  }, [authorPosts]);

  const fetchPosts = async () => {
    if (!isLoggedIn) {
      toast({
        title: "Please Login In",
        description: "Login to see your own profile!"
      })
      return;
    }
    try {
      console.log("fetching posts for AuthorId: ", author.id);
      const response = await axios.get(`${API}/blogs/fetch-author-posts/${author.id}`);
      const posts = response.data.posts;
      console.log("Author Posts: ", posts);
      const result = [...posts];
      setPost(result);
    } catch (err) {
      toast({
        title: "error occured while fetching posts!",
        description: err.response.data.message || err.message || "unk"
      })
    }
  }

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`${API}/account/update/${author.id}`, {
        pen_name: editForm.pen_name,
        bio: editForm.bio
      });

      const formData = new FormData();
      formData.append("image", coverImage);

      const imgResponse = await axios.post(`${API}/images/store-image`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      const { imgHash, filePath } = imgResponse.data;
      console.log("Stored image hash:", imgHash);

      const imgUrl = `${API}/images/fetch-image/${filePath}`;

      const updAuthor = await axios.post(`${API}/account/update-avatar`, {
        id: author.id,
        imgUrl: imgUrl
      });

      const message = updAuthor.data.message;
      const updAuth = updAuthor.data.author
      console.log("New Avatar: ", updAuth);
      toast({
        title: "Image uploaded",
        description: `Image uploaded successfully`,
      });
      // Update local state
      setAuthor({
        ...author,
        avatar: imgUrl,
        pen_name: editForm.pen_name,
        bio: editForm.bio
      });

      setProfileUser(prev => ({
        ...prev,
        name: editForm.pen_name,
        bio: editForm.bio
      }));

      setIsEditOpen(false);
      toast({
        title: "Profile Updated",
        description: "Your profile has been updated successfully!"
      });
    } catch (err) {
      toast({
        title: "Update Failed",
        description: err.response?.data?.message || err.message || "Failed to update profile",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen">
      <Header user={profileUser} onLogout={() => console.log('Logout')} />

      <main>
        <div className="bg-gradient-to-r from-primary/20 to-chart-2/20 h-48" />

        <div className="container mx-auto px-4 max-w-6xl">
          <div className="relative -mt-24 mb-8">
            <div className="flex flex-col items-center text-center space-y-4">
              <Avatar className="h-32 w-32 border-4 border-background">
                <AvatarImage src={profileUser.avatar} />
                <AvatarFallback className="text-3xl">
                  {profileUser.name}
                </AvatarFallback>
              </Avatar>

              <div>
                <h1 className="text-3xl font-bold mb-2" data-testid="text-profile-name">
                  {profileUser.name}
                </h1>
                <p className="text-muted-foreground mb-4 max-w-2xl" data-testid="text-profile-bio">
                  {profileUser.bio}
                </p>
                <div className="flex items-center justify-center gap-6 text-sm mb-4">
                  <span>
                    <strong>{profileUser.postsCount}</strong> posts
                  </span>
                </div>

                <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline">Edit Profile</Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Edit Profile</DialogTitle>
                    </DialogHeader>
                    {/* Clickable Avatar for Upload */}
                    <div className="flex justify-center mb-4">
                      <label htmlFor="profileImageInput" className="cursor-pointer">
                        <Avatar className="h-24 w-24 border-2 border-background hover:brightness-75 transition">
                          <AvatarImage src={coverImage ? URL.createObjectURL(coverImage) : profileUser.avatar} />
                          <AvatarFallback className="text-xl">
                            {profileUser.name?.slice(0, 2)}
                          </AvatarFallback>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Camera className="h-4 w-4 text-white opacity-70 hover:opacity-100" />
                          </div>
                        </Avatar>
                        <input
                          id="profileImageInput"
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => setCoverImage(e.target.files[0])}
                        />
                      </label>
                    </div>
                    <form onSubmit={handleEditSubmit} className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <Label htmlFor="pen_name">Pen Name</Label>
                        <Input
                          id="pen_name"
                          value={editForm.pen_name}
                          onChange={(e) => setEditForm({ ...editForm, pen_name: e.target.value })}
                          placeholder="Enter your pen name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="bio">Bio</Label>
                        <Textarea
                          id="bio"
                          value={editForm.bio}
                          onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                          placeholder="Tell us about yourself"
                          rows={4}
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => setIsEditOpen(false)}>
                          Cancel
                        </Button>
                        <Button type="submit">Save Changes</Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>

          <div className="py-12">
            <h2 className="text-2xl font-bold mb-8">Published Posts</h2>
            {authorPosts && authorPosts.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {authorPosts.map((post) => (
                <BlogCard
                  key={post.id}
                  // excerpt={"Idk random shit"}
                  title={post.title}
                  coverImage={post.coverImage}
                  author={author}
                  publishedAt={post.publishedAt}
                  upvotes={post.upvotes}
                  comments={post.comments.length}
                  onClick={
                    () => {
                      navigate(`/post/${post.id}`);
                    }
                  }
                />
              ))}
            </div> : (
              <p className="text-center text-gray-500">No posts available</p>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}