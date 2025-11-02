import CommentSection from './CommentSection';

export default function CommentSectionExample() {
  const mockComments = [
    {
      id: '1',
      author: {
        name: 'Emily Rodriguez',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
      },
      content: 'This is exactly what I needed! Thank you for sharing.',
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
    {
      id: '2',
      author: {
        name: 'Michael Park',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
      },
      content: 'Could you elaborate more on the third point? I find it fascinating.',
      createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    },
  ];

  return (
    <div className="max-w-2xl p-8">
      <CommentSection 
        comments={mockComments}
        onAddComment={(content) => console.log('New comment:', content)}
      />
    </div>
  );
}
