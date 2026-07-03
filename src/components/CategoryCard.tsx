import { Link } from "react-router-dom";
import { LucideIcon } from "lucide-react";

interface CategoryCardProps {
  to: string;
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: "coral" | "teal" | "purple" | "golden";
  delay?: number;
}

const gradientStyles = {
  coral: {
    iconBg: "bg-gradient-to-br from-coral to-coral-light",
    glow: "group-hover:shadow-glow",
    border: "group-hover:border-coral/30",
  },
  teal: {
    iconBg: "bg-gradient-to-br from-teal to-teal-light",
    glow: "group-hover:shadow-glow-teal",
    border: "group-hover:border-teal/30",
  },
  purple: {
    iconBg: "bg-gradient-to-br from-purple to-purple-light",
    glow: "group-hover:shadow-glow-purple",
    border: "group-hover:border-purple/30",
  },
  golden: {
    iconBg: "bg-gradient-to-br from-golden to-golden-light",
    glow: "group-hover:shadow-glow-golden",
    border: "group-hover:border-golden/30",
  },
};

const CategoryCard = ({ to, icon: Icon, title, description, gradient, delay = 0 }: CategoryCardProps) => {
  const styles = gradientStyles[gradient];
  
  return (
    <Link 
      to={to} 
      className="group block animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`glass-card-hover p-8 h-full ${styles.glow} ${styles.border}`}>
        {/* Icon */}
        <div className={`category-icon ${styles.iconBg} mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
          <Icon className="w-8 h-8 text-primary-foreground" />
        </div>
        
        {/* Content */}
        <h3 className="font-display text-2xl font-bold text-foreground mb-3 group-hover:translate-x-1 transition-transform duration-300">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
        
        {/* Arrow indicator */}
        <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-muted-foreground group-hover:text-foreground transition-colors">
          <span>Explore</span>
          <span className="transform transition-transform duration-300 group-hover:translate-x-2">→</span>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;
