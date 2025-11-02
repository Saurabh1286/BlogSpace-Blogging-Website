import CommentItem from './CommentItem';

export default function CommentItemExample() {
  return (
    <div className="max-w-2xl p-4">
      <CommentItem
        author={{
          name: 'Alex Chen',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
        }}
        content="Great article! I've been looking for a comprehensive guide on this topic. The examples are really helpful and easy to follow."
        createdAt={new Date(Date.now() - 30 * 60 * 1000)}
      />
    </div>
  );
}
