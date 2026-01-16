import { useState } from "react";
import BlogList from "@/components/BlogList";
import BlogDetail from "@/components/BlogDetail";
import CreateBlogForm from "@/components/CreateBlogForm";
import { BookOpen, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground">BlogApp</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Home</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Categories</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</a>
            </nav>
            <Button variant="outline" size="sm">
              <User className="w-4 h-4 mr-2" />
              Profile
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-border bg-card py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Blog Application
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Stay updated with the latest articles on technology, finance, and lifestyle
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row min-h-[calc(100vh-180px)]">
          {/* Left Panel - Blog List */}
          <aside className="w-full lg:w-[320px] xl:w-[360px] flex-shrink-0 border-r border-border bg-card">
            <div className="sticky top-14">
              <div className="flex items-center justify-between px-4 py-4 border-b border-border">
                <h2 className="text-sm font-semibold text-foreground">Latest Articles</h2>
                <CreateBlogForm />
              </div>
              <div className="p-3 overflow-y-auto max-h-[calc(100vh-240px)]">
                <BlogList
                  selectedBlogId={selectedBlogId}
                  onSelectBlog={setSelectedBlogId}
                />
              </div>
            </div>
          </aside>

          {/* Right Panel - Blog Detail */}
          <section className="flex-1 bg-background">
            <div className="p-6 md:p-8 max-w-3xl mx-auto">
              <BlogDetail blogId={selectedBlogId} />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Index;
