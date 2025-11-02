import { useContext, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import CommentItem from "./CommentItem";
import { MessageCircle } from "lucide-react";
import axios from "axios";
import { authorContext } from "../../pages/authorContext";
import { useToast } from "@/hooks/use-toast"
export default function CommentSection({ comments = [], onAddComment }) {
  const [newComment, setNewComment] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      if (onAddComment) {
        onAddComment(newComment);
      }
      setNewComment("");
      console.log("Comment submitted:", newComment);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <MessageCircle className="h-5 w-5" />
        <h3 className="text-2xl font-semibold">
          Comments ({comments.length})
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Textarea
          placeholder="Share your thoughts..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          className="min-h-[100px] resize-none"
          data-testid="input-comment"
        />
        <Button
          type="submit"
          disabled={!newComment.trim()}
          data-testid="button-submit-comment"
        >
          Post Comment
        </Button>
      </form>

      <div className="divide-y">
        {comments.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            No comments yet. Be the first to share your thoughts!
          </p>
        ) : (
          comments.map((comment) => (
            <CommentItem key={comment.id} {...comment} />
          ))
        )}
      </div>
    </div>
  );
}
