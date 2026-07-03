import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  BookOpen,
  Sparkles,
  Palette,
  Home,
  ArrowLeft,
  ExternalLink,
  Calculator,
  Atom,
  Beaker,
  Microscope,
  FlaskConical,
  BookText,
  Languages,
  History,
  Globe,
  Scale,
  TrendingUp,
  Book,
  Zap,
  Heart,
  Lightbulb,
  Star,
} from "lucide-react";
import FloatingShapes from "@/components/FloatingShapes";

const queryClient = new QueryClient();

// ============================================================
// STATIC LINK DIRECTORY - ALL LINKS IN ONE PLACE
// ============================================================

// NCERT BOOKS - Replace "PASTE_LINK_HERE" with actual links
const NCERT_LINKS = {
  class6: {
    mathematics: "https://static.qumath.in/static/website/old-cdn-static/ncert-solutions/NCERT-books-for-class-6-maths.pdf",
    science: "https://www.drishtiias.com/images/pdf/science%20class%206.pdf",
    english: "https://ncert.nic.in/textbook/pdf/fepr1ps.pdf",
    hindi: "https://www.scribd.com/doc/14121307/NCERT-Book-Hindi-Vasant-Class-VI",
    sanskrit: "https://www.scribd.com/document/102594190/NCERT-Sanskrit-Ruchira-Class-VI",
    social: "https://www.drishtiias.com/images/pdf/Polity6.pdf",
  },
  class7: {
    mathematics: "https://static.qumath.in/static/website/old-cdn-static/ncert-solutions/ncert-books-for-class-7-maths.pdf",
    science: "https://www.drishtiias.com/images/pdf/Copy%20of%20science%20class%207.pdf",
    english: "https://www.scribd.com/doc/14144578/NCERT-Book-English-Honey-Comb-Class-VII",
    hindi: "https://www.drishtiias.com/hindi/images/pdf/NCERT-Hindi-Class-7-Science.pdf",
    sanskrit: "https://www.scribd.com/doc/14147040/Ncert-Book-Sanskrit-Ruchira-Class-Vii",
    social: "https://www.anujjindal.in/wp-content/uploads/2022/06/History-Class-7th.pdf",
  },
  class8: {
    mathematics: "https://static.qumath.in/static/website/old-cdn-static/ncert-solutions/ncert-books-for-class-8-maths.pdf",
    science: "https://www.drishtiias.com/images/pdf/science%20class%208.pdf",
    english: "https://www.ncert.nic.in/textbook/pdf/hehd101.pdf",
    hindi: "https://www.drishtiias.com/hindi/images/pdf/NCERT-Hindi-Class-8-Science.pdf",
    sanskrit: "https://www.scribd.com/document/511376335/Ruchira-Class-8-Sanskrit",
    social: "https://www.drishtiias.com/images/pdf/OUR%20PAST%20PART%202%20CLASS%208%20SOCIAL%20SCIENCE.pdf",
  },
  class9: {
    mathematics: "https://static.qumath.in/static/website/old-cdn-static/ncert-solutions/ncert-books-for-class-9-maths.pdf",
    science: "https://www.drishtiias.com/images/pdf/class%209%20science.pdf",
    english: "https://skajic.com/uploads/ebook/39/21620behive-9_compressed.pdf",
    hindi: "https://bseh.org.in/uploads/ebooks/0a57d8234215ad347206e1e8a4e68317aa6f8c78.pdf",
    sanskrit: "https://www.scribd.com/doc/14397105/NCERT-Book-Sanskrit-Class-IX",
    social: "https://www.drishtiias.com/images/pdf/class%209%20abc.pdf",
  },
  class10: {
    mathematics: "https://static.qumath.in/static/website/old-cdn-static/ncert-solutions/ncert-books-for-class-10-maths.pdf",
    science: "https://www.drishtiias.com/images/pdf/NCERT-Class-10-Science.pdf",
    english: "https://cbseacademic.nic.in/web_material/publication/LitratureReader_ClassX_2023.pdf",
    hindi: "https://bseh.org.in/uploads/ebooks/10_Class_10th_Kshitij_Bhag_2_144pp.pdf",
    sanskrit: "https://bseh.org.in/uploads/ebooks/20_Class_10th_Shemushi_Sansktit_120pp.pdf",
    social: "https://www.drishtiias.com/images/pdf/NCERT-Class-10-History.pdf",
  },
  class11: {
    physics: "https://www.drishtiias.com/images/pdf/NCERT-Class-11-Physics-Part-1.pdf",
    chemistry: "https://www.drishtiias.com/images/pdf/NCERT-Class-11-Chemistry-Part-1.pdf",
    mathematics: "https://static.qumath.in/static/website/old-cdn-static/ncert-solutions/ncert-books-for-class-11-maths.pdf",
    biology: "https://ncert.nic.in/textbook/pdf/kebo105.pdf",
    history: "https://www.drishtiias.com/images/pdf/NCERT-Class-11-History.pdf",
    politicalScience: "https://www.drishtiias.com/images/pdf/NCERT-Class-11-Political-Science-Part-1.pdf",
    accountancy: "https://www.scribd.com/document/771606637/Class-11-Accountancy-i-Ncert-Text-Book-2024-25",
    business: "https://www.scribd.com/doc/14102600/NCERT-Book-Business-Studies-Class-XI",
  },
  class12: {
    physics: "https://www.drishtiias.com/images/pdf/NCERT-Class-12-Physics-Part-1.pdf",
    chemistry: "https://www.scribd.com/document/854480336/Class-12-Chemistry-Part-II-NCERT-Textbook-2025-26",
    mathematics: "https://www.scribd.com/document/855416140/Class-12-Maths-Part-II-NCERT-Textbook-2025-26",
    biology: "https://www.drishtiias.com/images/pdf/NCERT-Class-12-Biology.pdf",
    history: "https://www.drishtiias.com/images/pdf/NCERT-Class-12-History-Part-1%20(1).pdf",
    politicalScience: "https://www.drishtiias.com/images/pdf/NCERT-Class-12-Political-Science-Part-1.pdf",
    accountancy: "https://cdnbbsr.s3waas.gov.in/s3kv047f4684c492eab31de60f1e8fad92/uploads/2024/07/2024070846.pdf",
    business: "https://www.scribd.com/document/427905815/class-12-business-studies-Part-2-pdf",
  },
};

// STORY & COMIC BOOKS - Replace "PASTE_LINK_HERE" with actual links
const STORY_LINKS = {
  comics: {
    comic1: { title: "Defective Detectives", link: "https://www.scribd.com/doc/178676407/Tinkle-Comics-pdf" },
    comic2: { title: "Archie Comic", link: "https://archiecomics.com/wp-content/uploads/bonus/ADD261/files/assets/basic-html/page-1.html" },
    comic3: { title: "Champak Comics", link: "https://www.scribd.com/document/424826792/champak-kid-book-pdf" },
  },
  moral: {
    moral1: { title: "Panchatantra", link: "chrome-extension://efaidnbmnnnibpcajpcglclefindmkaj/https://www.banyantree.in/jagdishpur/wp-content/uploads/2020/06/Panchatantra-.pdf" },
    moral2: { title: "Tenali Rama", link: "chrome-extension://efaidnbmnnnibpcajpcglclefindmkaj/https://kvinshamlalibrary.wordpress.com/wp-content/uploads/2020/07/tenali-raman-.pdf" },
    moral3: { title: "Dashavatara", link: "chrome-extension://efaidnbmnnnibpcajpcglclefindmkaj/https://www.kamakoti.org/kamakoti/books/Dashavatara-Children-Edition.pdf" },
  },
  short: {
    short1: { title: "Short Story 1", link: "chrome-extension://efaidnbmnnnibpcajpcglclefindmkaj/https://andonovicmilica.wordpress.com/wp-content/uploads/2018/07/short-stories-for-children.pdf" },
    short2: { title: "Short Story 2", link: "https://www.scribd.com/document/356127317/Green-Book-of-Short-Stories-pdf" },
    short3: { title: "Short Story 3", link: "chrome-extension://efaidnbmnnnibpcajpcglclefindmkaj/https://storage.dtelab.com.ar/uploads/2023/02/short-stories-for-children-ingles-primaria-continuemos-estudiando.pdf" },
  },
};

// ACTIVITY BOOKS - Replace "PASTE_LINK_HERE" with actual links
const ACTIVITY_LINKS = {
  art: {
    art1: { title: "Art & Craft Book 1", link: "https://www.scribd.com/document/469268931/Share-Nursery-Art-And-Craft-pdf-version-1-pdf" },
    art2: { title: "Art & Craft Book 2", link: "https://www.scribd.com/document/763080216/Art-And-Craft-Activity-Book-6-or" },
  },
  gk: {
    gk1: { title: "General Knowledge 1", link: "https://nibmehub.com/opac-service/pdf/read/Students%20Encyclopedia%20of%20General%20Knowledge-%20Ahmad.%20K.A..pdf" },
    gk2: { title: "General Knowledge 2", link: "https://evershinepublishers.com/image/catalog/products/download/GK_BOOK_1.pdf" },
  },
  values: {
    value1: { title: "Value Education 1", link: "https://bestwaypublications.com/wp-content/uploads/2024/12/Moral-Value-1.pdf" },
    value2: { title: "Value Education 2", link: "https://bestwaypublications.com/wp-content/uploads/2024/12/Moral-Value-8.pdf" },
  },
  personality: {
    pd1: { title: "Personality Dev 1", link: "https://www.bharathuniv.ac.in/colleges1/downloads/courseware_ece/notes/BSS201%20-%20PERSONALITY.pdf" },
    pd2: { title: "Personality Dev 2", link: "https://estudantedavedanta.net/Personality-Development.pdf" },
  },
};

// ============================================================
// PAGE TYPES
// ============================================================
type Page = "home" | "ncert" | "ncert-class" | "stories" | "activities";

const App = () => {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [selectedClass, setSelectedClass] = useState<number>(6);

  const goHome = () => setCurrentPage("home");
  const goToNCERT = () => setCurrentPage("ncert");
  const goToClass = (classNum: number) => {
    setSelectedClass(classNum);
    setCurrentPage("ncert-class");
  };
  const goToStories = () => setCurrentPage("stories");
  const goToActivities = () => setCurrentPage("activities");

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <div className="min-h-screen relative">
          <FloatingShapes />
          
          <main className="relative z-10 container mx-auto px-4 py-8">
            {currentPage === "home" && (
              <HomePage 
                onNCERT={goToNCERT}
                onStories={goToStories}
                onActivities={goToActivities}
              />
            )}
            
            {currentPage === "ncert" && (
              <NCERTPage onHome={goHome} onSelectClass={goToClass} />
            )}
            
            {currentPage === "ncert-class" && (
              <NCERTClassPage 
                classNum={selectedClass} 
                onBack={goToNCERT}
                onHome={goHome}
              />
            )}
            
            {currentPage === "stories" && (
              <StoriesPage onHome={goHome} />
            )}
            
            {currentPage === "activities" && (
              <ActivitiesPage onHome={goHome} />
            )}
          </main>
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

// ============================================================
// HOME PAGE
// ============================================================
const HomePage = ({
  onNCERT,
  onStories,
  onActivities,
}: {
  onNCERT: () => void;
  onStories: () => void;
  onActivities: () => void;
}) => (
  <div className="animate-slide-up">
    {/* Hero Section */}
    <section className="text-center mb-16 md:mb-20">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
        <span className="w-2 h-2 rounded-full bg-coral animate-pulse" />
        <span className="text-sm font-semibold text-muted-foreground">Free Access for All Students</span>
      </div>
      
      <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
        <span className="gradient-text">Student</span>
        <br />
        <span className="text-foreground">Digital Library</span>
      </h1>
      
      <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
        Your free gateway to NCERT textbooks, exciting stories, and creative learning materials. 
        Designed for students from <span className="font-semibold text-foreground">Class 6 to Class 12</span>.
      </p>
      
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
      <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-10 text-foreground">
        Explore Our Collection
      </h2>
      
      <div className="grid md:grid-cols-3 gap-6 md:gap-8">
        {/* NCERT Books Card */}
        <button
          onClick={onNCERT}
          className="glass-card p-6 text-left group hover:shadow-glow-coral transition-all duration-300 hover:-translate-y-1"
        >
          <div className="w-14 h-14 rounded-xl bg-coral/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <BookOpen className="w-7 h-7 text-coral" />
          </div>
          <h3 className="font-display text-xl font-bold text-foreground mb-2">NCERT Books</h3>
          <p className="text-muted-foreground text-sm">Access official NCERT textbooks for all subjects from Class 6 to Class 12.</p>
        </button>
        
        {/* Story Books Card */}
        <button
          onClick={onStories}
          className="glass-card p-6 text-left group hover:shadow-glow-teal transition-all duration-300 hover:-translate-y-1"
        >
          <div className="w-14 h-14 rounded-xl bg-teal/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Sparkles className="w-7 h-7 text-teal" />
          </div>
          <h3 className="font-display text-xl font-bold text-foreground mb-2">Story & Comic Books</h3>
          <p className="text-muted-foreground text-sm">Explore comics, moral stories, and short tales that make reading fun.</p>
        </button>
        
        {/* Activity Books Card */}
        <button
          onClick={onActivities}
          className="glass-card p-6 text-left group hover:shadow-glow-purple transition-all duration-300 hover:-translate-y-1"
        >
          <div className="w-14 h-14 rounded-xl bg-purple/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Palette className="w-7 h-7 text-purple" />
          </div>
          <h3 className="font-display text-xl font-bold text-foreground mb-2">Learning & Activities</h3>
          <p className="text-muted-foreground text-sm">Art, craft, GK, and personality development books for creative minds.</p>
        </button>
      </div>
    </section>
    
    <footer className="text-center mt-16 md:mt-20">
      <p className="text-sm text-muted-foreground">
        📚 No login required • Free for all students • Official NCERT content
      </p>
    </footer>
  </div>
);

// ============================================================
// NCERT PAGE - CLASS SELECTION
// ============================================================
const NCERTPage = ({
  onHome,
  onSelectClass,
}: {
  onHome: () => void;
  onSelectClass: (classNum: number) => void;
}) => (
  <div className="animate-slide-up">
    <button
      onClick={onHome}
      className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
    >
      <Home className="w-4 h-4" />
      <span>Home</span>
    </button>
    
    <div className="text-center mb-12">
      <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
        <span className="gradient-text-coral">NCERT Textbooks</span>
      </h1>
      <p className="text-muted-foreground max-w-xl mx-auto">
        Select your class to access official NCERT textbooks. All content links directly to external pages.
      </p>
    </div>
    
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
        {[6, 7, 8, 9, 10, 11, 12].map((classNum, index) => (
          <button
            key={classNum}
            onClick={() => onSelectClass(classNum)}
            className="glass-card p-6 text-center group hover:shadow-glow-coral transition-all duration-300 hover:-translate-y-1"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <div className="font-display text-4xl font-bold text-coral mb-2 group-hover:scale-110 transition-transform">
              {classNum}
            </div>
            <div className="text-sm text-muted-foreground">Class {classNum}</div>
          </button>
        ))}
      </div>
    </div>
    
    <div className="max-w-2xl mx-auto mt-12 glass-card p-6 text-center">
      <p className="text-muted-foreground">
        <span className="font-semibold text-foreground">Note:</span> Clicking on any subject will open the external textbook page in a new tab.
      </p>
    </div>
  </div>
);

// ============================================================
// NCERT CLASS PAGE - SUBJECTS WITH DIRECT <a> TAGS
// ============================================================
const NCERTClassPage = ({
  classNum,
  onBack,
  onHome,
}: {
  classNum: number;
  onBack: () => void;
  onHome: () => void;
}) => {
  const getGradient = (index: number) => {
    const colors = ["coral", "teal", "purple", "golden", "sky", "mint"];
    return colors[index % colors.length];
  };

  return (
    <div className="animate-slide-up">
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Classes</span>
        </button>
        <button
          onClick={onHome}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </button>
      </div>
      
      <div className="text-center mb-12">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
          <span className="gradient-text-teal">Class {classNum} Textbooks</span>
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Click any subject to open the official NCERT textbook in a new tab.
        </p>
      </div>
      
      <div className="max-w-5xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          
          {/* ============================================ */}
          {/* CLASS 6 SUBJECTS - DIRECT <a> TAGS ONLY */}
          {/* ============================================ */}
          {classNum === 6 && (
            <>
              <a href={NCERT_LINKS.class6.mathematics} target="_blank" rel="noopener noreferrer"
                className={`glass-card p-5 group hover:shadow-glow-coral transition-all duration-300 hover:-translate-y-1`}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-coral/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Calculator className="w-6 h-6 text-coral" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Mathematics
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 6 Mathematics</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class6.science} target="_blank" rel="noopener noreferrer"
                className={`glass-card p-5 group hover:shadow-glow-teal transition-all duration-300 hover:-translate-y-1`}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-teal/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FlaskConical className="w-6 h-6 text-teal" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Science
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 6 Science</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class6.english} target="_blank" rel="noopener noreferrer"
                className={`glass-card p-5 group hover:shadow-glow-purple transition-all duration-300 hover:-translate-y-1`}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <BookText className="w-6 h-6 text-purple" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      English
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 6 English</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class6.hindi} target="_blank" rel="noopener noreferrer"
                className={`glass-card p-5 group hover:shadow-glow-golden transition-all duration-300 hover:-translate-y-1`}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-golden/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Languages className="w-6 h-6 text-golden" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Hindi
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 6 Hindi</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class6.sanskrit} target="_blank" rel="noopener noreferrer"
                className={`glass-card p-5 group hover:shadow-glow-sky transition-all duration-300 hover:-translate-y-1`}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sky/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Languages className="w-6 h-6 text-sky" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Sanskrit
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 6 Sanskrit</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class6.social} target="_blank" rel="noopener noreferrer"
                className={`glass-card p-5 group hover:shadow-glow-mint transition-all duration-300 hover:-translate-y-1`}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-mint/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Globe className="w-6 h-6 text-mint" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Social
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 6 Social Studies</p>
                  </div>
                </div>
              </a>
            </>
          )}
          
          {/* ============================================ */}
          {/* CLASS 7 SUBJECTS */}
          {/* ============================================ */}
          {classNum === 7 && (
            <>
              <a href={NCERT_LINKS.class7.mathematics} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-coral transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-coral/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Calculator className="w-6 h-6 text-coral" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Mathematics
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 7 Mathematics</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class7.science} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-teal transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-teal/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FlaskConical className="w-6 h-6 text-teal" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Science
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 7 Science</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class7.english} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-purple transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <BookText className="w-6 h-6 text-purple" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      English
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 7 English</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class7.hindi} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-golden transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-golden/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Languages className="w-6 h-6 text-golden" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Hindi
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 7 Hindi</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class7.sanskrit} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-sky transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sky/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Languages className="w-6 h-6 text-sky" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Sanskrit
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 7 Sanskrit</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class7.social} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-mint transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-mint/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Globe className="w-6 h-6 text-mint" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Social
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 7 Social Studies</p>
                  </div>
                </div>
              </a>
            </>
          )}
          
          {/* ============================================ */}
          {/* CLASS 8 SUBJECTS */}
          {/* ============================================ */}
          {classNum === 8 && (
            <>
              <a href={NCERT_LINKS.class8.mathematics} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-coral transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-coral/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Calculator className="w-6 h-6 text-coral" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Mathematics
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 8 Mathematics</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class8.science} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-teal transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-teal/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FlaskConical className="w-6 h-6 text-teal" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Science
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 8 Science</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class8.english} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-purple transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <BookText className="w-6 h-6 text-purple" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      English
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 8 English</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class8.hindi} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-golden transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-golden/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Languages className="w-6 h-6 text-golden" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Hindi
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 8 Hindi</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class8.sanskrit} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-sky transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sky/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Languages className="w-6 h-6 text-sky" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Sanskrit
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 8 Sanskrit</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class8.social} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-mint transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-mint/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Globe className="w-6 h-6 text-mint" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Social
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 8 Social Studies</p>
                  </div>
                </div>
              </a>
            </>
          )}
          
          {/* ============================================ */}
          {/* CLASS 9 SUBJECTS */}
          {/* ============================================ */}
          {classNum === 9 && (
            <>
              <a href={NCERT_LINKS.class9.mathematics} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-coral transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-coral/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Calculator className="w-6 h-6 text-coral" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Mathematics
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 9 Mathematics</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class9.science} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-teal transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-teal/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FlaskConical className="w-6 h-6 text-teal" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Science
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 9 Science</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class9.english} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-purple transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <BookText className="w-6 h-6 text-purple" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      English
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 9 English</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class9.hindi} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-golden transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-golden/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Languages className="w-6 h-6 text-golden" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Hindi
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 9 Hindi</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class9.sanskrit} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-sky transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sky/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Languages className="w-6 h-6 text-sky" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Sanskrit
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 9 Sanskrit</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class9.social} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-mint transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-mint/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Globe className="w-6 h-6 text-mint" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Social
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 9 Social Studies</p>
                  </div>
                </div>
              </a>
            </>
          )}
          
          {/* ============================================ */}
          {/* CLASS 10 SUBJECTS */}
          {/* ============================================ */}
          {classNum === 10 && (
            <>
              <a href={NCERT_LINKS.class10.mathematics} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-coral transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-coral/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Calculator className="w-6 h-6 text-coral" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Mathematics
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 10 Mathematics</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class10.science} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-teal transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-teal/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FlaskConical className="w-6 h-6 text-teal" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Science
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 10 Science</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class10.english} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-purple transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <BookText className="w-6 h-6 text-purple" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      English
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 10 English</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class10.hindi} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-golden transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-golden/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Languages className="w-6 h-6 text-golden" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Hindi
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 10 Hindi</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class10.sanskrit} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-sky transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sky/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Languages className="w-6 h-6 text-sky" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Sanskrit
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 10 Sanskrit</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class10.social} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-mint transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-mint/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Globe className="w-6 h-6 text-mint" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Social
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 10 Social Studies</p>
                  </div>
                </div>
              </a>
            </>
          )}
          
          {/* ============================================ */}
          {/* CLASS 11 SUBJECTS */}
          {/* ============================================ */}
          {classNum === 11 && (
            <>
              <a href={NCERT_LINKS.class11.physics} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-coral transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-coral/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Atom className="w-6 h-6 text-coral" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Physics
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 11 Physics</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class11.chemistry} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-teal transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-teal/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Beaker className="w-6 h-6 text-teal" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Chemistry
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 11 Chemistry</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class11.mathematics} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-purple transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Calculator className="w-6 h-6 text-purple" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Mathematics
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 11 Mathematics</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class11.biology} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-golden transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-golden/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Microscope className="w-6 h-6 text-golden" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Biology
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 11 Biology</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class11.history} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-sky transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sky/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <History className="w-6 h-6 text-sky" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      History
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 11 History</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class11.politicalScience} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-mint transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-mint/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Scale className="w-6 h-6 text-mint" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Political Science
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 11 Political Science</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class11.accountancy} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-coral transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-coral/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <TrendingUp className="w-6 h-6 text-coral" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Accountancy
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 11 Accountancy</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class11.business} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-teal transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-teal/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <BookText className="w-6 h-6 text-teal" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Business Studies
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 11 Business Studies</p>
                  </div>
                </div>
              </a>
            </>
          )}
          
          {/* ============================================ */}
          {/* CLASS 12 SUBJECTS */}
          {/* ============================================ */}
          {classNum === 12 && (
            <>
              <a href={NCERT_LINKS.class12.physics} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-coral transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-coral/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Atom className="w-6 h-6 text-coral" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Physics
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 12 Physics</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class12.chemistry} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-teal transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-teal/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Beaker className="w-6 h-6 text-teal" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Chemistry
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 12 Chemistry</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class12.mathematics} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-purple transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Calculator className="w-6 h-6 text-purple" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Mathematics
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 12 Mathematics</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class12.biology} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-golden transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-golden/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Microscope className="w-6 h-6 text-golden" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Biology
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 12 Biology</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class12.history} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-sky transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sky/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <History className="w-6 h-6 text-sky" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      History
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 12 History</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class12.politicalScience} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-mint transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-mint/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Scale className="w-6 h-6 text-mint" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Political Science
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 12 Political Science</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class12.accountancy} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-coral transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-coral/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <TrendingUp className="w-6 h-6 text-coral" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Accountancy
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 12 Accountancy</p>
                  </div>
                </div>
              </a>
              
              <a href={NCERT_LINKS.class12.business} target="_blank" rel="noopener noreferrer"
                className="glass-card p-5 group hover:shadow-glow-teal transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-teal/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <BookText className="w-6 h-6 text-teal" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                      Business Studies
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">NCERT Class 12 Business Studies</p>
                  </div>
                </div>
              </a>
            </>
          )}
          
        </div>
      </div>
    </div>
  );
};

// ============================================================
// STORIES PAGE - DIRECT <a> TAGS ONLY
// ============================================================
const StoriesPage = ({ onHome }: { onHome: () => void }) => (
  <div className="animate-slide-up">
    <button
      onClick={onHome}
      className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
    >
      <Home className="w-4 h-4" />
      <span>Home</span>
    </button>
    
    <div className="text-center mb-12">
      <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
        <span className="gradient-text-teal">Story & Comic Books</span>
      </h1>
      <p className="text-muted-foreground max-w-xl mx-auto">
        Click any book to open it in a new tab. All links redirect to external pages.
      </p>
    </div>
    
    <div className="max-w-5xl mx-auto space-y-12">
      
      {/* COMIC BOOKS SECTION */}
      <section>
        <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
          <Zap className="w-6 h-6 text-coral" />
          Comic Books
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <a href={STORY_LINKS.comics.comic1.link} target="_blank" rel="noopener noreferrer"
            className="glass-card p-5 group hover:shadow-glow-coral transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-coral/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6 text-coral" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                  {STORY_LINKS.comics.comic1.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground">External link</p>
              </div>
            </div>
          </a>
          
          <a href={STORY_LINKS.comics.comic2.link} target="_blank" rel="noopener noreferrer"
            className="glass-card p-5 group hover:shadow-glow-coral transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-coral/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6 text-coral" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                  {STORY_LINKS.comics.comic2.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground">External link</p>
              </div>
            </div>
          </a>
          
          <a href={STORY_LINKS.comics.comic3.link} target="_blank" rel="noopener noreferrer"
            className="glass-card p-5 group hover:shadow-glow-coral transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-coral/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6 text-coral" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                  {STORY_LINKS.comics.comic3.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground">External link</p>
              </div>
            </div>
          </a>
        </div>
      </section>
      
      {/* MORAL STORIES SECTION */}
      <section>
        <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
          <Heart className="w-6 h-6 text-teal" />
          Moral Stories
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <a href={STORY_LINKS.moral.moral1.link} target="_blank" rel="noopener noreferrer"
            className="glass-card p-5 group hover:shadow-glow-teal transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Heart className="w-6 h-6 text-teal" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                  {STORY_LINKS.moral.moral1.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground">External link</p>
              </div>
            </div>
          </a>
          
          <a href={STORY_LINKS.moral.moral2.link} target="_blank" rel="noopener noreferrer"
            className="glass-card p-5 group hover:shadow-glow-teal transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Heart className="w-6 h-6 text-teal" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                  {STORY_LINKS.moral.moral2.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground">External link</p>
              </div>
            </div>
          </a>
          
          <a href={STORY_LINKS.moral.moral3.link} target="_blank" rel="noopener noreferrer"
            className="glass-card p-5 group hover:shadow-glow-teal transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Heart className="w-6 h-6 text-teal" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                  {STORY_LINKS.moral.moral3.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground">External link</p>
              </div>
            </div>
          </a>
        </div>
      </section>
      
      {/* SHORT STORIES SECTION */}
      <section>
        <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
          <BookOpen className="w-6 h-6 text-purple" />
          Short Stories
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <a href={STORY_LINKS.short.short1.link} target="_blank" rel="noopener noreferrer"
            className="glass-card p-5 group hover:shadow-glow-purple transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6 text-purple" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                  {STORY_LINKS.short.short1.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground">External link</p>
              </div>
            </div>
          </a>
          
          <a href={STORY_LINKS.short.short2.link} target="_blank" rel="noopener noreferrer"
            className="glass-card p-5 group hover:shadow-glow-purple transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6 text-purple" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                  {STORY_LINKS.short.short2.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground">External link</p>
              </div>
            </div>
          </a>
          
          <a href={STORY_LINKS.short.short3.link} target="_blank" rel="noopener noreferrer"
            className="glass-card p-5 group hover:shadow-glow-purple transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6 text-purple" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                  {STORY_LINKS.short.short3.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground">External link</p>
              </div>
            </div>
          </a>
        </div>
      </section>
      
    </div>
  </div>
);

// ============================================================
// ACTIVITIES PAGE - DIRECT <a> TAGS ONLY
// ============================================================
const ActivitiesPage = ({ onHome }: { onHome: () => void }) => (
  <div className="animate-slide-up">
    <button
      onClick={onHome}
      className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
    >
      <Home className="w-4 h-4" />
      <span>Home</span>
    </button>
    
    <div className="text-center mb-12">
      <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
        <span className="gradient-text-purple">Learning & Activities</span>
      </h1>
      <p className="text-muted-foreground max-w-xl mx-auto">
        Click any book to open it in a new tab. All links redirect to external pages.
      </p>
    </div>
    
    <div className="max-w-5xl mx-auto space-y-12">
      
      {/* ART & CRAFT SECTION */}
      <section>
        <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
          <Palette className="w-6 h-6 text-coral" />
          Art & Craft
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <a href={ACTIVITY_LINKS.art.art1.link} target="_blank" rel="noopener noreferrer"
            className="glass-card p-5 group hover:shadow-glow-coral transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-coral/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Palette className="w-6 h-6 text-coral" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                  {ACTIVITY_LINKS.art.art1.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground">External link</p>
              </div>
            </div>
          </a>
          
          <a href={ACTIVITY_LINKS.art.art2.link} target="_blank" rel="noopener noreferrer"
            className="glass-card p-5 group hover:shadow-glow-coral transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-coral/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Palette className="w-6 h-6 text-coral" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                  {ACTIVITY_LINKS.art.art2.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground">External link</p>
              </div>
            </div>
          </a>
        </div>
      </section>
      
      {/* GENERAL KNOWLEDGE SECTION */}
      <section>
        <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
          <Lightbulb className="w-6 h-6 text-teal" />
          General Knowledge
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <a href={ACTIVITY_LINKS.gk.gk1.link} target="_blank" rel="noopener noreferrer"
            className="glass-card p-5 group hover:shadow-glow-teal transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Lightbulb className="w-6 h-6 text-teal" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                  {ACTIVITY_LINKS.gk.gk1.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground">External link</p>
              </div>
            </div>
          </a>
          
          <a href={ACTIVITY_LINKS.gk.gk2.link} target="_blank" rel="noopener noreferrer"
            className="glass-card p-5 group hover:shadow-glow-teal transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Lightbulb className="w-6 h-6 text-teal" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                  {ACTIVITY_LINKS.gk.gk2.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground">External link</p>
              </div>
            </div>
          </a>
        </div>
      </section>
      
      {/* VALUE EDUCATION SECTION */}
      <section>
        <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
          <Heart className="w-6 h-6 text-purple" />
          Value Education
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <a href={ACTIVITY_LINKS.values.value1.link} target="_blank" rel="noopener noreferrer"
            className="glass-card p-5 group hover:shadow-glow-purple transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Heart className="w-6 h-6 text-purple" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                  {ACTIVITY_LINKS.values.value1.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground">External link</p>
              </div>
            </div>
          </a>
          
          <a href={ACTIVITY_LINKS.values.value2.link} target="_blank" rel="noopener noreferrer"
            className="glass-card p-5 group hover:shadow-glow-purple transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Heart className="w-6 h-6 text-purple" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                  {ACTIVITY_LINKS.values.value2.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground">External link</p>
              </div>
            </div>
          </a>
        </div>
      </section>
      
      {/* PERSONALITY DEVELOPMENT SECTION */}
      <section>
        <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
          <Star className="w-6 h-6 text-golden" />
          Personality Development
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <a href={ACTIVITY_LINKS.personality.pd1.link} target="_blank" rel="noopener noreferrer"
            className="glass-card p-5 group hover:shadow-glow-golden transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-golden/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Star className="w-6 h-6 text-golden" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                  {ACTIVITY_LINKS.personality.pd1.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground">External link</p>
              </div>
            </div>
          </a>
          
          <a href={ACTIVITY_LINKS.personality.pd2.link} target="_blank" rel="noopener noreferrer"
            className="glass-card p-5 group hover:shadow-glow-golden transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-golden/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Star className="w-6 h-6 text-golden" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-foreground mb-1 flex items-center gap-2">
                  {ACTIVITY_LINKS.personality.pd2.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground">External link</p>
              </div>
            </div>
          </a>
        </div>
      </section>
      
    </div>
  </div>
);

export default App;
