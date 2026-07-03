import FloatingShapes from "@/components/FloatingShapes";
import BackToHome from "@/components/BackToHome";
import PageHeader from "@/components/PageHeader";
import ClassCard from "@/components/ClassCard";

const NCERTBooks = () => {
  const classes = [6, 7, 8, 9, 10, 11, 12];
  
  return (
    <div className="min-h-screen relative">
      <FloatingShapes />
      
      <main className="relative z-10 container mx-auto px-4 py-8">
        <BackToHome />
        
        <PageHeader 
          title="NCERT Textbooks"
          subtitle="Select your class to access official NCERT textbooks. All content links directly to the official NCERT website."
          gradient="coral"
        />
        
        {/* Class Grid */}
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
            {classes.map((classNum, index) => (
              <ClassCard 
                key={classNum} 
                classNumber={classNum}
                delay={index * 80}
              />
            ))}
          </div>
        </div>
        
        {/* Info card */}
        <div className="max-w-2xl mx-auto mt-12 glass-card p-6 text-center animate-slide-up" style={{ animationDelay: '600ms' }}>
          <p className="text-muted-foreground">
            <span className="font-semibold text-foreground">Note:</span> Clicking on any subject will open the official NCERT textbook page in a new tab. No PDFs are stored locally.
          </p>
        </div>
      </main>
    </div>
  );
};

export default NCERTBooks;
