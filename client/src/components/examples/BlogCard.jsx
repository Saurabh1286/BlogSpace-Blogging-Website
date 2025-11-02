import BlogCard from './BlogCard';
import coverImage1 from '@assets/generated_images/Tech_blog_cover_1_5f7b1f35.png';

export default function BlogCardExample() {
  return (
    <div className="max-w-sm p-4">
      <BlogCard
        id="1"
        title="Getting Started with Modern Web Development"
        excerpt="Learn the fundamentals of building modern web applications with React, TypeScript, and the latest tools."
        coverImage={coverImage1}
        author={{
          name: 'Sarah Johnson',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        }}
        publishedAt={new Date(Date.now() - 2 * 60 * 60 * 1000)}
        upvotes={42}
        comments={8}
        onClick={() => console.log('Card clicked')}
      />
    </div>
  );
}
