import { useMemo } from "react";
import { useParams, Navigate } from "react-router-dom";
import {
  Atom,
  Beaker,
  Book,
  BookText,
  Calculator,
  FlaskConical,
  Globe,
  History,
  Languages,
  Microscope,
  Scale,
  TrendingUp,
} from "lucide-react";
import FloatingShapes from "@/components/FloatingShapes";
import BackToHome from "@/components/BackToHome";
import PageHeader from "@/components/PageHeader";
import BookCard from "@/components/BookCard";

// IMPORTANT: Keep NCERT links super simple (plain href strings).
// You can paste the official NCERT URLs here.
const NCERT_SUBJECTS_BY_CLASS: Record<
  number,
  { name: string; code: string; href: string }[]
> = {
  6: [
    {
      name: "Mathematics",
      code: "lemh1",
      href: "https://ncert.nic.in/textbook.php?lemh1=6-6",
    },
    { name: "Science", code: "fesc1", href: "https://ncert.nic.in/textbook.php?fesc1=0-16" },
    { name: "English - Honeysuckle", code: "fehl1", href: "https://archive.org/details/andersenstales00ande" },
    { name: "Social Science - History", code: "fess1", href: "https://ncert.nic.in/textbook.php?fess1=0-11" },
    { name: "Social Science - Geography", code: "fess2", href: "https://ncert.nic.in/textbook.php?fess2=0-8" },
    { name: "Social Science - Civics", code: "fess3", href: "https://ncert.nic.in/textbook.php?fess3=0-9" },
    { name: "Hindi - Vasant", code: "fhvs1", href: "https://ncert.nic.in/textbook.php?fhvs1=0-17" },
    { name: "Sanskrit - Ruchira", code: "fsrc1", href: "https://ncert.nic.in/textbook.php?fsrc1=0-15" },
  ],
  7: [
    { name: "Mathematics", code: "gemh1", href: "https://ncert.nic.in/textbook.php?gemh1=0-15" },
    { name: "Science", code: "gesc1", href: "https://ncert.nic.in/textbook.php?gesc1=0-18" },
    { name: "English - Honeycomb", code: "gehc1", href: "https://ncert.nic.in/textbook.php?gehc1=0-10" },
    { name: "Social Science - History", code: "gess1", href: "https://ncert.nic.in/textbook.php?gess1=0-10" },
    { name: "Social Science - Geography", code: "gess2", href: "https://ncert.nic.in/textbook.php?gess2=0-9" },
    { name: "Social Science - Civics", code: "gess3", href: "https://ncert.nic.in/textbook.php?gess3=0-9" },
    { name: "Hindi - Vasant", code: "ghvs1", href: "https://ncert.nic.in/textbook.php?ghvs1=0-20" },
    { name: "Sanskrit - Ruchira", code: "gsrc1", href: "https://ncert.nic.in/textbook.php?gsrc1=0-15" },
  ],
  8: [
    { name: "Mathematics", code: "hemh1", href: "https://ncert.nic.in/textbook.php?hemh1=0-16" },
    { name: "Science", code: "hesc1", href: "https://ncert.nic.in/textbook.php?hesc1=0-18" },
    { name: "English - Honeydew", code: "hehd1", href: "https://ncert.nic.in/textbook.php?hehd1=0-10" },
    { name: "Social Science - History", code: "hess1", href: "https://ncert.nic.in/textbook.php?hess1=0-12" },
    { name: "Social Science - Geography", code: "hess2", href: "https://ncert.nic.in/textbook.php?hess2=0-6" },
    { name: "Social Science - Civics", code: "hess3", href: "https://ncert.nic.in/textbook.php?hess3=0-10" },
    { name: "Hindi - Vasant", code: "hhvs1", href: "https://ncert.nic.in/textbook.php?hhvs1=0-18" },
    { name: "Sanskrit - Ruchira", code: "hsrc1", href: "https://ncert.nic.in/textbook.php?hsrc1=0-15" },
  ],
  9: [
    { name: "Mathematics", code: "iemh1", href: "https://ncert.nic.in/textbook.php?iemh1=0-15" },
    { name: "Science", code: "iesc1", href: "https://ncert.nic.in/textbook.php?iesc1=0-15" },
    { name: "English - Beehive", code: "iebe1", href: "https://ncert.nic.in/textbook.php?iebe1=0-11" },
    { name: "Social Science - History", code: "iess1", href: "https://ncert.nic.in/textbook.php?iess1=0-8" },
    { name: "Social Science - Geography", code: "iess2", href: "https://ncert.nic.in/textbook.php?iess2=0-6" },
    { name: "Social Science - Civics", code: "iess3", href: "https://ncert.nic.in/textbook.php?iess3=0-6" },
    { name: "Social Science - Economics", code: "iess4", href: "https://ncert.nic.in/textbook.php?iess4=0-4" },
    { name: "Hindi - Kshitij", code: "ihks1", href: "https://ncert.nic.in/textbook.php?ihks1=0-17" },
    { name: "Sanskrit - Shemushi", code: "issh1", href: "https://ncert.nic.in/textbook.php?issh1=0-12" },
  ],
  10: [
    { name: "Mathematics", code: "jemh1", href: "https://ncert.nic.in/textbook.php?jemh1=0-15" },
    { name: "Science", code: "jesc1", href: "https://ncert.nic.in/textbook.php?jesc1=0-16" },
    { name: "English - First Flight", code: "jeff1", href: "https://ncert.nic.in/textbook.php?jeff1=0-11" },
    { name: "Social Science - History", code: "jess1", href: "https://ncert.nic.in/textbook.php?jess1=0-8" },
    { name: "Social Science - Geography", code: "jess2", href: "https://ncert.nic.in/textbook.php?jess2=0-7" },
    { name: "Social Science - Civics", code: "jess3", href: "https://ncert.nic.in/textbook.php?jess3=0-8" },
    { name: "Social Science - Economics", code: "jess4", href: "https://ncert.nic.in/textbook.php?jess4=0-5" },
    { name: "Hindi - Kshitij", code: "jhks1", href: "https://ncert.nic.in/textbook.php?jhks1=0-17" },
    { name: "Sanskrit - Shemushi", code: "jssh1", href: "https://ncert.nic.in/textbook.php?jssh1=0-12" },
  ],
  11: [
    { name: "Mathematics", code: "kemh1", href: "https://ncert.nic.in/textbook.php?kemh1=0-16" },
    { name: "Physics Part 1", code: "keph1", href: "https://ncert.nic.in/textbook.php?keph1=0-8" },
    { name: "Physics Part 2", code: "keph2", href: "https://ncert.nic.in/textbook.php?keph2=0-7" },
    { name: "Chemistry Part 1", code: "kech1", href: "https://ncert.nic.in/textbook.php?kech1=0-7" },
    { name: "Chemistry Part 2", code: "kech2", href: "https://ncert.nic.in/textbook.php?kech2=0-7" },
    { name: "Biology", code: "kebo1", href: "https://ncert.nic.in/textbook.php?kebo1=0-22" },
    { name: "English - Hornbill", code: "kehb1", href: "https://ncert.nic.in/textbook.php?kehb1=0-8" },
    { name: "Economics", code: "keec1", href: "https://ncert.nic.in/textbook.php?keec1=0-10" },
    { name: "Accountancy Part 1", code: "keac1", href: "https://ncert.nic.in/textbook.php?keac1=0-12" },
    { name: "Accountancy Part 2", code: "keac2", href: "https://ncert.nic.in/textbook.php?keac2=0-9" },
    { name: "Business Studies", code: "kebs1", href: "https://ncert.nic.in/textbook.php?kebs1=0-10" },
    { name: "History", code: "kehi1", href: "https://ncert.nic.in/textbook.php?kehi1=0-11" },
    { name: "Political Science", code: "keps1", href: "https://ncert.nic.in/textbook.php?keps1=0-10" },
    { name: "Geography", code: "kegy1", href: "https://ncert.nic.in/textbook.php?kegy1=0-7" },
  ],
  12: [
    { name: "Mathematics Part 1", code: "lemh1", href: "https://ncert.nic.in/textbook.php?lemh1=0-6" },
    { name: "Mathematics Part 2", code: "lemh2", href: "https://ncert.nic.in/textbook.php?lemh2=0-7" },
    { name: "Physics Part 1", code: "leph1", href: "https://ncert.nic.in/textbook.php?leph1=0-8" },
    { name: "Physics Part 2", code: "leph2", href: "https://ncert.nic.in/textbook.php?leph2=0-6" },
    { name: "Chemistry Part 1", code: "lech1", href: "https://ncert.nic.in/textbook.php?lech1=0-9" },
    { name: "Chemistry Part 2", code: "lech2", href: "https://ncert.nic.in/textbook.php?lech2=0-7" },
    { name: "Biology", code: "lebo1", href: "https://ncert.nic.in/textbook.php?lebo1=0-16" },
    { name: "English - Flamingo", code: "lefl1", href: "https://ncert.nic.in/textbook.php?lefl1=0-8" },
    { name: "Economics - Micro", code: "leec1", href: "https://ncert.nic.in/textbook.php?leec1=0-6" },
    { name: "Economics - Macro", code: "leec2", href: "https://ncert.nic.in/textbook.php?leec2=0-6" },
    { name: "Accountancy Part 1", code: "leac1", href: "https://ncert.nic.in/textbook.php?leac1=0-6" },
    { name: "Accountancy Part 2", code: "leac2", href: "https://ncert.nic.in/textbook.php?leac2=0-5" },
    { name: "Business Studies", code: "lebs1", href: "https://ncert.nic.in/textbook.php?lebs1=0-12" },
    { name: "History", code: "lehi1", href: "https://ncert.nic.in/textbook.php?lehi1=0-15" },
    { name: "Political Science", code: "leps1", href: "https://ncert.nic.in/textbook.php?leps1=0-9" },
    { name: "Geography", code: "legy1", href: "https://ncert.nic.in/textbook.php?legy1=0-7" },
  ],
};

// Map subject names to icons
const getSubjectIcon = (name: string) => {
  const lowerName = name.toLowerCase();
  if (lowerName.includes("math")) return Calculator;
  if (lowerName.includes("physics")) return Atom;
  if (lowerName.includes("chemistry")) return Beaker;
  if (lowerName.includes("biology")) return Microscope;
  if (lowerName.includes("science")) return FlaskConical;
  if (lowerName.includes("english")) return BookText;
  if (lowerName.includes("hindi") || lowerName.includes("sanskrit")) return Languages;
  if (lowerName.includes("history")) return History;
  if (lowerName.includes("geography")) return Globe;
  if (lowerName.includes("civics") || lowerName.includes("political")) return Scale;
  if (
    lowerName.includes("economics") ||
    lowerName.includes("accountancy") ||
    lowerName.includes("business")
  )
    return TrendingUp;
  return Book;
};

// Map subjects to colors
const getSubjectGradient = (
  index: number
): "coral" | "teal" | "purple" | "golden" | "sky" | "mint" => {
  const gradients: ("coral" | "teal" | "purple" | "golden" | "sky" | "mint")[] = [
    "coral",
    "teal",
    "purple",
    "golden",
    "sky",
    "mint",
  ];
  return gradients[index % gradients.length];
};

const NCERTClass = () => {
  const { classId } = useParams();
  const classNum = parseInt(classId?.replace("class-", "") || "0");

  const subjects = useMemo(
    () => NCERT_SUBJECTS_BY_CLASS[classNum] ?? null,
    [classNum]
  );

  if (!subjects) {
    return <Navigate to="/ncert" replace />;
  }

  return (
    <div className="min-h-screen relative">
      <FloatingShapes />
      
      <main className="relative z-10 container mx-auto px-4 py-8">
        <BackToHome 
          showBackButton 
          backTo="/ncert" 
          backLabel="All Classes"
        />
        
        <PageHeader 
          title={`Class ${classNum} Textbooks`}
          subtitle={`Browse all NCERT textbooks available for Class ${classNum}. Click any subject to open the official textbook.`}
          gradient={classNum <= 10 ? "teal" : "purple"}
        />
        
        {/* Subjects Grid */}
        <div className="max-w-5xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {subjects.map((subject, index) => (
              <BookCard
                key={`${classNum}-${subject.code}`}
                href={subject.href}
                icon={getSubjectIcon(subject.name)}
                title={subject.name}
                description={`Official NCERT ${subject.name} textbook`}
                gradient={getSubjectGradient(index)}
                delay={index * 60}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default NCERTClass;
