import { useState } from "react";
import { Zap, Heart, BookOpen } from "lucide-react";
import FloatingShapes from "@/components/FloatingShapes";
import BackToHome from "@/components/BackToHome";
import PageHeader from "@/components/PageHeader";
import BookCard from "@/components/BookCard";
import { Button } from "@/components/ui/button";
import { getBooksByCategory, type BookItem } from "@/data/storyBooks";

type Category = "comic" | "moral" | "short";

const categories: { id: Category; label: string; icon: typeof Zap }[] = [
  { id: "comic", label: "Comic Books", icon: Zap },
  { id: "moral", label: "Moral Stories", icon: Heart },
  { id: "short", label: "Short Stories", icon: BookOpen },
];

const categoryGradients: Record<Category, "coral" | "teal" | "purple"> = {
  comic: "coral",
  moral: "teal",
  short: "purple",
};

const StoryBooks = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("comic");
  const books = getBooksByCategory(activeCategory);
  
  return (
    <div className="min-h-screen relative">
      <FloatingShapes />
      
      <main className="relative z-10 container mx-auto px-4 py-8">
        <BackToHome />
        
        <PageHeader 
          title="Story & Comic Books"
          subtitle="Dive into exciting adventures with comics, learn valuable lessons from moral stories, and explore magical short tales."
          gradient="teal"
        />
        
        {/* Category Tabs */}
        <div className="max-w-3xl mx-auto mb-10">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <Button
                  key={cat.id}
                  variant={isActive ? categoryGradients[cat.id] : "glass"}
                  size="lg"
                  onClick={() => setActiveCategory(cat.id)}
                  className="gap-2"
                >
                  <Icon className="w-5 h-5" />
                  {cat.label}
                </Button>
              );
            })}
          </div>
        </div>
        
        {/* Books Grid */}
        <div className="max-w-5xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {books.map((book, index) => (
              <BookCard
                key={book.title}
                href={book.link}
                icon={categories.find(c => c.id === activeCategory)?.icon || BookOpen}
                title={book.title}
                description={book.description}
                gradient={categoryGradients[activeCategory]}
                delay={index * 60}
              />
            ))}
          </div>
        </div>
        
        {/* Info note */}
        <div className="max-w-2xl mx-auto mt-12 glass-card p-6 text-center">
          <p className="text-muted-foreground">
            <span className="font-semibold text-foreground">📖 Reading Tip:</span> All books open in a new tab from trusted educational archives. Happy reading!
          </p>
        </div>
      </main>
    </div>
  );
};

export default StoryBooks;
