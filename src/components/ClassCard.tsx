import { Link } from "react-router-dom";

interface ClassCardProps {
  classNumber: number;
  delay?: number;
}

const classColors = [
  "from-coral to-coral-light",
  "from-teal to-teal-light",
  "from-purple to-purple-light",
  "from-golden to-golden-light",
  "from-sky to-teal-light",
  "from-mint to-teal",
  "from-coral-light to-golden",
];

const ClassCard = ({ classNumber, delay = 0 }: ClassCardProps) => {
  const colorIndex = (classNumber - 6) % classColors.length;
  const gradient = classColors[colorIndex];
  
  return (
    <Link 
      to={`/ncert/class-${classNumber}`}
      className="group block animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="glass-card-hover p-6 text-center group-hover:shadow-glass-hover">
        {/* Class number badge */}
        <div className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-lg`}>
          <span className="font-display text-3xl font-bold text-primary-foreground">
            {classNumber}
          </span>
        </div>
        
        {/* Label */}
        <h3 className="font-display text-xl font-bold text-foreground">
          Class {classNumber}
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          {classNumber <= 10 ? "Secondary" : "Senior Secondary"}
        </p>
      </div>
    </Link>
  );
};

export default ClassCard;
