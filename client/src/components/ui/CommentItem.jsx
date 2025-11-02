import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDistanceToNow } from "date-fns";

export default function CommentItem({ author, content, createdAt }) {
  return (
    <div className="flex gap-4 py-4" data-testid="comment-item">
      <Avatar className="h-10 w-10">
        <AvatarImage src={author?.avatar} />
        <AvatarFallback>
          {author?.name?.slice(0, 2)?.toUpperCase()}
        </AvatarFallback>
      </Avatar>

      <div className="flex-1 space-y-2">
        <div className="flex items-baseline gap-3">
          <p className="font-medium" data-testid="text-comment-author">
            {author?.name}
          </p>
          <p
            className="text-xs text-muted-foreground"
            data-testid="text-comment-time"
          >
            {formatDistanceToNow(new Date(createdAt), { addSuffix: true })}
          </p>
        </div>
        <p
          className="text-muted-foreground leading-relaxed"
          data-testid="text-comment-content"
        >
          {content}
        </p>
      </div>
    </div>
  );
}
