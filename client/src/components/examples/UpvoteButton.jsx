import UpvoteButton from './UpvoteButton';

export default function UpvoteButtonExample() {
  return (
    <div className="p-8 flex gap-4">
      <UpvoteButton initialCount={24} />
      <UpvoteButton initialCount={156} initialUpvoted={true} />
    </div>
  );
}
