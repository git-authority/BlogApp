import { Blog } from "@/types/blog";
import { cn } from "@/lib/utils";
import { TrendingUp, Briefcase, Scale, Lightbulb, Cpu, Heart, Compass } from "lucide-react";

interface BlogCardProps {
  blog: Blog;
  isActive: boolean;
  onClick: () => void;
}

const getCategoryIcon = (category: string) => {
  const iconMap: Record<string, React.ReactNode> = {
    finance: <TrendingUp className="w-3.5 h-3.5" />,
    business: <Briefcase className="w-3.5 h-3.5" />,
    career: <Briefcase className="w-3.5 h-3.5" />,
    regulations: <Scale className="w-3.5 h-3.5" />,
    skills: <Lightbulb className="w-3.5 h-3.5" />,
    tech: <Cpu className="w-3.5 h-3.5" />,
    technology: <Cpu className="w-3.5 h-3.5" />,
    health: <Heart className="w-3.5 h-3.5" />,
    lifestyle: <Compass className="w-3.5 h-3.5" />,
    education: <Lightbulb className="w-3.5 h-3.5" />,
    environment: <Compass className="w-3.5 h-3.5" />,
  };
  return iconMap[category.toLowerCase()] || <TrendingUp className="w-3.5 h-3.5" />;
};

const getCategoryColor = (category: string): string => {
  const colorMap: Record<string, string> = {
    finance: "text-primary",
    tech: "text-primary",
    technology: "text-primary",
    health: "text-badge-health",
    lifestyle: "text-badge-lifestyle",
    travel: "text-badge-travel",
    career: "text-primary",
    business: "text-primary",
    education: "text-primary",
    environment: "text-badge-health",
  };
  return colorMap[category.toLowerCase()] || "text-primary";
};

const formatTimeAgo = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInDays = Math.floor(diffInHours / 24);
  const diffInWeeks = Math.floor(diffInDays / 7);

  if (diffInHours < 1) return "Just now";
  if (diffInHours < 24) return `${diffInHours} hours ago`;
  if (diffInDays === 1) return "1 day ago";
  if (diffInDays < 7) return `${diffInDays} days ago`;
  if (diffInWeeks === 1) return "1 week ago";
  return `${diffInWeeks} weeks ago`;
};

const BlogCard = ({ blog, isActive, onClick }: BlogCardProps) => {
  const primaryCategory = blog.category[0];

  return (
    <article
      onClick={onClick}
      className={cn(
        "blog-card group",
        isActive && "active"
      )}
    >
      {/* Header: Category + Date */}
      <div className="flex items-center justify-between mb-2">
        <div className={cn("flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide", getCategoryColor(primaryCategory))}>
          {getCategoryIcon(primaryCategory)}
          <span>{primaryCategory}</span>
        </div>
        <time className="text-xs text-muted-foreground">
          {formatTimeAgo(blog.date)}
        </time>
      </div>

      {/* Title */}
      <h3 className="text-sm font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
        {blog.title}
      </h3>

      {/* Description */}
      <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
        {blog.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {blog.category.slice(0, 2).map((cat) => (
          <span
            key={cat}
            className="inline-flex items-center px-2 py-0.5 rounded-md bg-muted text-xs text-muted-foreground"
          >
            {cat}
          </span>
        ))}
      </div>
    </article>
  );
};

export default BlogCard;
