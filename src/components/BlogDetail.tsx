import { useBlog } from "@/hooks/useBlogs";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, Share2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

interface BlogDetailProps {
  blogId: number | null;
}

const BlogDetailSkeleton = () => (
  <div className="animate-fade-in">
    <Skeleton className="w-full h-64 md:h-80 rounded-xl mb-6" />
    <div className="flex items-center gap-2 mb-3">
      <Skeleton className="h-4 w-16" />
      <Skeleton className="h-4 w-20" />
    </div>
    <Skeleton className="h-10 w-3/4 mb-4" />
    <Skeleton className="h-10 w-32 mb-6" />
    <div className="grid grid-cols-3 gap-4 mb-8">
      <Skeleton className="h-16 rounded-lg" />
      <Skeleton className="h-16 rounded-lg" />
      <Skeleton className="h-16 rounded-lg" />
    </div>
    <div className="space-y-3">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  </div>
);

const EmptyState = () => (
  <div className="flex flex-col items-center justify-center h-full text-center py-20">
    <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
      <svg
        className="w-12 h-12 text-muted-foreground"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    </div>
    <h3 className="text-xl font-semibold text-foreground mb-2">
      Select a blog to read
    </h3>
    <p className="text-muted-foreground max-w-sm">
      Choose a blog from the list to view its full content here.
    </p>
  </div>
);

const calculateReadTime = (content: string): number => {
  const wordsPerMinute = 200;
  const words = content.split(/\s+/).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
};

const BlogDetail = ({ blogId }: BlogDetailProps) => {
  const { data: blog, isLoading, error } = useBlog(blogId);

  if (blogId === null) {
    return <EmptyState />;
  }

  if (isLoading) {
    return <BlogDetailSkeleton />;
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>Failed to load blog details.</AlertDescription>
      </Alert>
    );
  }

  if (!blog) {
    return <EmptyState />;
  }

  const formattedDate = new Date(blog.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const readTime = calculateReadTime(blog.content);

  return (
    <article className="animate-fade-in">
      {/* Cover Image */}
      <div className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden mb-6">
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      {/* Category + Read Time */}
      <div className="flex items-center gap-2 text-sm mb-3">
        <span className="text-primary font-medium uppercase">
          {blog.category[0]}
        </span>
        <span className="text-muted-foreground">·</span>
        <span className="text-muted-foreground">{readTime} min read</span>
      </div>

      {/* Title */}
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
        {blog.title}
      </h1>

      {/* Share Button */}
      <Button variant="default" size="sm" className="mb-6">
        <Share2 className="w-4 h-4 mr-2" />
        Share Article
      </Button>

      {/* Meta Info Bar */}
      <div className="grid grid-cols-3 gap-4 mb-8 p-4 bg-muted/50 rounded-lg border border-border">
        <div className="text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Category</p>
          <p className="text-sm font-medium text-foreground">
            {blog.category.join(" & ")}
          </p>
        </div>
        <div className="text-center border-x border-border">
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Read Time</p>
          <p className="text-sm font-medium text-foreground">{readTime} Mins</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Date</p>
          <p className="text-sm font-medium text-foreground">{formattedDate}</p>
        </div>
      </div>

      {/* Description */}
      <p className="text-base text-foreground leading-relaxed mb-6">
        {blog.description}
      </p>

      {/* Content */}
      <div className="prose prose-slate max-w-none">
        {blog.content.split('\n\n').map((paragraph, index) => (
          <p key={index} className="text-muted-foreground leading-relaxed mb-4">
            {paragraph}
          </p>
        ))}
      </div>

      {/* Tags */}
      <div className="mt-8 pt-6 border-t border-border">
        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-3">Tags</p>
        <div className="flex flex-wrap gap-2">
          {blog.category.map((cat) => (
            <span
              key={cat}
              className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
            >
              {cat}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

export default BlogDetail;
