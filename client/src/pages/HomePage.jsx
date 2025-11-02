import { useLocation } from "wouter";
import Header from "@/components/ui/Header";
import BlogCard from "@/components/ui/BlogCard";
import coverImage1 from '@assets/generated_images/Tech_blog_cover_1_5f7b1f35.png';
import coverImage2 from '@assets/generated_images/Travel_blog_cover_4f057edf.png';
import coverImage3 from '@assets/generated_images/Food_blog_cover_d89af346.png';
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { authorContext } from "./authorContext";

export default function HomePage() {
  const [, navigate] = useLocation();
  const POST_API = 'http://localhost:5000/api/blogs';
  const { isLoggedIn, API } = useContext(authorContext);
  const mockUser = {
    id: '1',
    username: 'johndoe',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
  };

  // Define mockPosts outside useEffect so it's accessible everywhere
  const mockPosts = [
    // {
    //   id: '1',
    //   title: 'The Future of Web Development: What to Expect in 2025',
    //   excerpt: 'Exploring the latest trends, frameworks, and technologies that are shaping the future of web development.',
    //   coverImage: coverImage1,
    //   author: { name: 'Sarah Johnson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    //   publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    //   upvotes: 142,
    //   comments: 23,
    // },
    // {
    //   id: '2',
    //   title: 'Hidden Gems: 10 Underrated Travel Destinations',
    //   excerpt: 'Discover breathtaking locations that deserve more attention from travelers seeking unique experiences.',
    //   coverImage: coverImage2,
    //   author: { name: 'Marcus Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus' },
    //   publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    //   upvotes: 89,
    //   comments: 15,
    // },
    // {
    //   id: '3',
    //   title: 'Mastering the Art of Sourdough: A Beginner\'s Guide',
    //   excerpt: 'Learn how to create the perfect sourdough starter and bake delicious artisan bread at home.',
    //   coverImage: coverImage3,
    //   author: { name: 'Emma Rodriguez', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma' },
    //   publishedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    //   upvotes: 67,
    //   comments: 12,
    // },
  ];

  // Initialize state with mockPosts
  const [posts, setPosts] = useState(mockPosts);

  const fetchPost = async () => {
    try {
      const response = await axios.get(`${POST_API}/allposts`);
      if (response.data.posts && response.data.posts.length > 0) {
        // Merge mockPosts with API posts, avoiding duplicates by id
        const results = response.data.posts;
        console.log("Results: ", results);
        const mergedPosts = [
          ...results
        ];
        for (let post of mergedPosts) {
          if (post._authorID) {
            try {
              const authorRes = await axios.get(`${POST_API}/fetch-author/${post._authorID}`);
              post.author = authorRes.data.author; // directly modify the post
            } catch (err) {
              console.log(`Failed to fetch author for post ${post.id}:`, err);
              post.author = null; // fallback
            }
          }
        }
        setPosts(mergedPosts);
        console.log("Posts: ", posts);
      }
    } catch (err) {
      console.log('Error occurred: ', err);
    }
  };

  useEffect(() => {
    console.log(posts)
  }, [posts]);
  useEffect(() => {
    // if(!isLoggedIn) navigate('/auth');
    fetchPost(); // fetch posts on mount
    console.log(posts);
    console.log('login status: ', isLoggedIn);
  }, []);

  return (
    <div className="min-h-screen">
      <Header user={mockUser} onLogout={() => console.log('Logout')} />

      <main className="container mx-auto px-4 py-12">
        <div className="mb-12 text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold">
            Discover Stories That Matter
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A community of writers and readers sharing knowledge, experiences, and inspiration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <BlogCard
              key={post.id}
              // excerpt={"Idk random shit"}
              title={post.title}
              coverImage={post.coverImage}
              author={post.author}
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
        </div>
      </main>
    </div>
  );
}
