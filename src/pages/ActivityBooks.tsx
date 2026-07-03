import { useState } from "react";
import { Palette, Lightbulb, Heart, Star } from "lucide-react";
import FloatingShapes from "@/components/FloatingShapes";
import BackToHome from "@/components/BackToHome";
import PageHeader from "@/components/PageHeader";
import BookCard from "@/components/BookCard";
import { Button } from "@/components/ui/button";
import { getActivityBooksByCategory, type ActivityBook } from "@/data/activityBooks";

type Category = "art" | "gk" | "values" | "personality";

const categories: { id: Category; label: string; icon: typeof Palette }[] = [
  { id: "art", label: "Art & Craft", icon: Palette },
  { id: "gk", label: "General Knowledge", icon: Lightbulb },
  { id: "values", label: "Value Education", icon: Heart },
  { id: "personality", label: "Personality Dev", icon: Star },
];

const categoryGradients: Record<Category, "coral" | "teal" | "purple" | "golden"> = {
  art: "coral",
  gk: "teal",
  values: "purple",
  personality: "golden",
};

const categoryColors: Record<Category, "coral" | "teal" | "purple"> = {
  art: "coral",
  gk: "teal",
  values: "purple",
  personality: "coral",
};

const ActivityBooks = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("art");
  const books = getActivityBooksByCategory(activeCategory);
  
  return (
    <div className="min-h-screen relative">
      <FloatingShapes />
      
      <main className="relative z-10 container mx-auto px-4 py-8">
        <BackToHome />
        
        <PageHeader 
          title="Learning & Activities"
          subtitle="Explore creative books on art, discover amazing facts, learn important values, and develop your personality."
          gradient="purple"
        />
        
        {/* Category Tabs */}
        <div className="max-w-4xl mx-auto mb-10">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <Button
                  key={cat.id}
                  variant={isActive ? categoryColors[cat.id] : "glass"}
                  size="lg"
                  onClick={() => setActiveCategory(cat.id)}
                  className="gap-2"
                >
                  <Icon className="w-5 h-5" />
                  <span className="hidden sm:inline">{cat.label}</span>
                  <span className="sm:hidden">{cat.label.split(' ')[0]}</span>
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
                icon={categories.find(c => c.id === activeCategory)?.icon || Palette}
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
            <span className="font-semibold text-foreground">🎨 Creative Corner:</span> These resources help develop skills beyond textbooks. Explore, create, and grow!
          </p>
        </div>
      </main>
    </div>
  );
};

export default ActivityBooks;
