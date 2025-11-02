import { useLocation } from "wouter"
import Header from "@/components/ui/Header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PenSquare, Heart, MessageCircle, FileText, Pencil, Trash2 } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

export default function DashboardPage() {
  const [, navigate] = useLocation()

  const mockUser = {
    id: '1',
    username: 'johndoe',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
  }

  const mockStats = {
    totalPosts: 12,
    totalUpvotes: 547,
    totalComments: 89,
  }

  const mockUserPosts = [
    {
      id: '1',
      title: 'The Future of Web Development',
      publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      upvotes: 142,
      comments: 23,
      status: 'published',
    },
    {
      id: '4',
      title: 'Building Scalable Microservices',
      publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      upvotes: 203,
      comments: 34,
      status: 'published',
    },
    {
      id: '7',
      title: 'Understanding React Server Components',
      publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      upvotes: 89,
      comments: 15,
      status: 'draft',
    },
  ]

  return (
    <div className="min-h-screen">
      <Header user={mockUser} onLogout={() => console.log('Logout')} />

      <main className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-4xl font-bold">Dashboard</h1>
          <Button onClick={() => navigate('/editor')} size="lg" data-testid="button-new-post">
            <PenSquare className="h-4 w-4 mr-2" />
            New Post
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold" data-testid="stat-total-posts">
                {mockStats.totalPosts}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Upvotes</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold" data-testid="stat-total-upvotes">
                {mockStats.totalUpvotes}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Comments</CardTitle>
              <MessageCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold" data-testid="stat-total-comments">
                {mockStats.totalComments}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Your Posts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockUserPosts.map((post) => (
                <div
                  key={post.id}
                  className="flex items-center justify-between p-4 rounded-lg border hover-elevate active-elevate-2"
                  data-testid={`post-item-${post.id}`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg">{post.title}</h3>
                      <Badge variant={post.status === 'published' ? 'default' : 'secondary'}>
                        {post.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>
                        {formatDistanceToNow(post.publishedAt, { addSuffix: true })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Heart className="h-3 w-3" />
                        {post.upvotes}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="h-3 w-3" />
                        {post.comments}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => console.log('Edit post:', post.id)}
                      data-testid={`button-edit-${post.id}`}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => console.log('Delete post:', post.id)}
                      data-testid={`button-delete-${post.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
