import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast"
import { useState } from "react";
import axios from "axios";

export default function UpvoteButton({ initialCount, initialUpvoted = false, postId, userId }) {
  const [upvoted, setUpvoted] = useState(initialUpvoted);
  const [count, setCount] = useState(initialCount);
  const { toast } = useToast()

  const handleUpvote = async () => {
    if (userId === "None") {
      toast({ title: "Login required", description: "You must be logged in to upvote" });
      return;
    }

    // Optimistic UI update
    setUpvoted(!upvoted);
    setCount(upvoted ? count - 1 : count + 1);

    try {
      const res = await axios.post("http://localhost:5000/api/blogs/toggle-upvote", {
        postId,
        userId,
      });

      // Sync with server response in case of discrepancy
      setUpvoted(res.data.upvoted);
      setCount(res.data.upvotes);
    } catch (err) {
      console.error("Failed to toggle upvote", err);
      // Revert UI in case of error
      setUpvoted(upvoted);
      setCount(count);
      alert("Failed to toggle upvote");
    }
  };

  return (
    <Button
      variant={upvoted ? "default" : "outline"}
      size="lg"
      onClick={handleUpvote}
      className="gap-2"
      data-testid="button-upvote"
    >
      <Heart className={`h-5 w-5 ${upvoted ? "fill-current" : ""}`} />
      <span data-testid="text-upvote-count">{count}</span>
    </Button>
  );
}
