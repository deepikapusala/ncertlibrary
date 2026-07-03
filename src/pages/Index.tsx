import { BookOpen, Sparkles, Palette } from "lucide-react";
import FloatingShapes from "@/components/FloatingShapes";
import CategoryCard from "@/components/CategoryCard";

const Index = () => {
  return (
    <div className="min-h-screen relative">
      <FloatingShapes />
      
      <main className="relative z-10 container mx-auto px-4 py-8 md:py-12">
        {/* Hero Section */}
        <section className="text-center mb-16 md:mb-20 animate-slide-up">
          {/* Decorative badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
            <span className="w-2 h-2 rounded-full bg-coral animate-pulse" />
            <span className="text-sm font-semibold text-muted-foreground">Free Access for All Students</span>
          </div>
          
          {/* Main title */}
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">Student</span>
            <br />
            <span className="text-foreground">Digital Library</span>
          </h1>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Your free gateway to NCERT textbooks, exciting stories, and creative learning materials. 
            Designed for students from <span className="font-semibold text-foreground">Class 6 to Class 12</span>.
          </p>
          
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            <div className="text-center">
              <div className="font-display text-3xl md:text-4xl font-bold text-coral">7+</div>
              <div className="text-sm text-muted-foreground">Classes</div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl md:text-4xl font-bold text-teal">50+</div>
              <div className="text-sm text-muted-foreground">Subjects</div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl md:text-4xl font-bold text-purple">100+</div>
              <div className="text-sm text-muted-foreground">Books</div>
            </div>
          </div>
        </section>
        
        {/* Category Cards */}
        <section className="max-w-5xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-10 text-foreground animate-slide-up">
            Explore Our Collection
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            <CategoryCard
              to="/ncert"
              icon={BookOpen}
              title="NCERT Books"
              description="Access official NCERT textbooks for all subjects from Class 6 to Class 12. Free and updated content."
              gradient="coral"
              delay={100}
            />
            
            <CategoryCard
              to="/stories"
              icon={Sparkles}
              title="Story & Comic Books"
              description="Explore exciting comics, moral stories, and short tales that make reading fun and educational."
              gradient="teal"
              delay={200}
            />
            
            <CategoryCard
              to="/activities"
              icon={Palette}
              title="Learning & Activities"
              description="Discover art, craft, general knowledge, and personality development books for creative minds."
              gradient="purple"
              delay={300}
            />
          </div>
        </section>
        
        {/* Footer note */}
        <footer className="text-center mt-16 md:mt-20 animate-slide-up" style={{ animationDelay: '400ms' }}>
          <p className="text-sm text-muted-foreground">
            📚 No login required • Free for all students • Official NCERT content
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Index;
