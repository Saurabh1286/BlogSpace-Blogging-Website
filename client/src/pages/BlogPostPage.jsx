import { useRoute } from "wouter"
import Header from "@/components/ui/Header"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { formatDistanceToNow } from "date-fns"
import UpvoteButton from "@/components/ui/UpvoteButton"
import CommentSection from "@/components/ui/CommentSection"
import coverImage1 from '@assets/generated_images/Tech_blog_cover_1_5f7b1f35.png'
import { useContext, useEffect, useState } from "react"
import axios from "axios"
import { authorContext } from "./authorContext"
import { useToast } from "@/hooks/use-toast"

export default function BlogPostPage() {
  const [, params] = useRoute("/post/:id")
  const id = params.id
  const [img, setImg] = useState(coverImage1)
  const [author, setAuthor] = useState(null)
  const [post, setPost] = useState(null)
  const { toast } = useToast()
  const { author: currentUser } = useContext(authorContext)

  const API = "http://localhost:5000/api";

  const [comments, setComments] = useState(null);
  const fetchAuthor = async (authorID) => {
    try {
      const res = await axios.get(`${API}/blogs/fetch-author/${authorID}`)
      setAuthor(res.data.author)
    } catch (err) {
      toast({
        title: "Error fetching author details",
        description: err.response?.data?.msg || err.message || "unknown error",
      })
    }
  }

  const fetchPost = async () => {
    try {
      console.log("Starting fetch for post id:", id)
      const response = await axios.get(`http://localhost:5000/api/blogs/fetch-post/${id}`)
      const postData = response.data.posts
      console.log("Fetched Post:", postData)

      setPost(postData)
      setImg(`${API}/images/fetch-image/${postData.coverImage || coverImage1}`)
      fetchAuthor(postData._authorID)
      fetchComments(id);
    } catch (err) {
      console.log("Error occurred: ", err)
      toast({
        title: "Error fetching post",
        description: err.response?.data?.msg || err.message || "unknown error",
      })
    }
  }

  const handleAddComment = async (content) => {
    if (!currentUser || currentUser.id === "None") {
      toast({ title: "Login required", description: "You must be logged in to comment" });
      return;
    }

    try {
      await axios.post(`${API}/blogs/add-comment`, {
        comment: content,
        commentorID: currentUser.id,
        id: id,
      });
      fetchComments(id); // Refresh comments after posting
    } catch (err) {
      toast({
        title: "Failed to add comment",
        description: err.response?.data?.msg || err.message,
      });
    }
  };


  const fetchComments = async (id) => {
    try {
      setComments([]);
      const response = await axios.get(`${API}/blogs/fetch-comment/${id}`);
      const comDetails = response.data.comDetail;
      console.log("Response: ", response.data);
      console.log("Comments: ", comDetails);
      if (comDetails == undefined) setComments([]);
      else {
        const formattedComments = comDetails.map(item => ({
          id: item.comment._id,
          author: {
            name: item.user?.pen_name || 'Anonymous',
            avatar: item.user?.avatar,
          },
          content: item.comment.comment,
          createdAt: item.comment.timeOfComment,
        }));
        setComments(formattedComments);
      }
    } catch (err) {
      toast({
        title: 'Comments fetch unsuccessful',
        description: 'Try again later',
      })
    }
  }
  useEffect(() => {
    fetchPost()
  }, [])

  const mockComments = [
    {
      id: '1',
      author: {
        name: 'Emily Rodriguez',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
      },
      content: 'Excellent overview! I\'m particularly excited about the WebAssembly developments.',
      createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    },
    {
      id: '2',
      author: {
        name: 'Michael Park',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
      },
      content: 'Great insights on edge computing. Do you have any resources for getting started?',
      createdAt: new Date(Date.now() - 30 * 60 * 1000),
    },
  ]

  const mockUser = {
    id: '1',
    username: 'johndoe',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
  }

  if (!post || !author) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header user={mockUser} onLogout={() => console.log('Logout')} />

      <article>
        <div
          className="relative h-96 md:h-[500px] flex items-end"
          style={{
            backgroundImage: `url(${img})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="relative container mx-auto px-4 pb-12 text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 max-w-4xl">
              {post.title}
            </h1>
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12 border-2 border-white">
                <AvatarImage src={author.avatar || img} />
                <AvatarFallback>{author.pen_name.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{author.pen_name}</p>
                <p className="text-sm text-white/80">
                  {formatDistanceToNow(new Date(post.publishedAt), { addSuffix: true })}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-3xl">
          <div className="py-8 flex items-center gap-4 border-b">
            <UpvoteButton
              initialCount={post.upvotes || 0}
              initialUpvoted={post.upvoted?.includes(currentUser?._id)}
              postId={id}
              userId={currentUser?.id}
            />
          </div>

          <div
            className="prose prose-lg max-w-none py-12 font-serif"
            dangerouslySetInnerHTML={{ __html: post.content }}
            data-testid="blog-content"
          />

          <div className="border-t py-12">
            <CommentSection
              comments={comments || []}
              onAddComment={handleAddComment}
              postId={id}
              onCommentAdded={() => fetchComments(id)}
            />
          </div>
        </div>
      </article>
    </div>
  )
}
