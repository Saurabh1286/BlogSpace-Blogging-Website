import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Heart, MessageCircle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default function BlogCard({
  title,
  excerpt,
  coverImage,
  author,
  publishedAt,
  upvotes,
  comments,
  onClick,
}) {  
  console.log(`IMAGE PATH: http://localhost:5000/api/images/fetch-image/${coverImage}`)
  console.log(author);
  return (
    <Card
      className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-transform duration-200 hover:scale-[1.02]"
      onClick={onClick}
      data-testid="card-blog"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={`http://localhost:5000/api/images/fetch-image/${coverImage}`}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-200" />
      </div>

      <div className="p-6 space-y-3">
        <h3
          className="text-2xl font-semibold line-clamp-2 leading-tight"
          data-testid="text-blog-title"
        >
          {title}
        </h3>

        <p
          className="text-muted-foreground line-clamp-2 leading-relaxed"
          data-testid="text-blog-excerpt"
        >
          {excerpt}
        </p>

        <div className="flex items-center justify-between pt-3 border-t">
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={author?.avatar} />
              <AvatarFallback>
                {author.pen_name.slice(0, 2)?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p
                className="text-sm font-medium"
                data-testid="text-author-name"
              >
                {author?.pen_name}
              </p>
              <p
                className="text-xs text-muted-foreground"
                data-testid="text-publish-date"
              >
                {formatDistanceToNow(new Date(publishedAt), { addSuffix: true })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="gap-1">
              <Heart className="h-3 w-3" />
              <span data-testid="text-upvote-count">{upvotes}</span>
            </Badge>
            <Badge variant="secondary" className="gap-1">
              <MessageCircle className="h-3 w-3" />
              <span data-testid="text-comment-count">{comments}</span>
            </Badge>
          </div>
        </div>
      </div>
    </Card>
  );
}
