import { ExternalLink } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface BookCardProps {
  href: string;
  icon: LucideIcon;
  title: string;
  description?: string;
  gradient: "coral" | "teal" | "purple" | "golden" | "sky" | "mint";
  delay?: number;
}

const gradientStyles = {
  coral: {
    iconBg: "bg-gradient-to-br from-coral to-coral-light",
    glow: "group-hover:shadow-glow",
  },
  teal: {
    iconBg: "bg-gradient-to-br from-teal to-teal-light",
    glow: "group-hover:shadow-glow-teal",
  },
  purple: {
    iconBg: "bg-gradient-to-br from-purple to-purple-light",
    glow: "group-hover:shadow-glow-purple",
  },
  golden: {
    iconBg: "bg-gradient-to-br from-golden to-golden-light",
    glow: "group-hover:shadow-glow-golden",
  },
  sky: {
    iconBg: "bg-gradient-to-br from-sky to-teal-light",
    glow: "group-hover:shadow-glow-teal",
  },
  mint: {
    iconBg: "bg-gradient-to-br from-mint to-teal",
    glow: "group-hover:shadow-glow-teal",
  },
};

const BookCard = ({ href, icon: Icon, title, description, gradient, delay = 0 }: BookCardProps) => {
  const styles = gradientStyles[gradient];
  
  return (
    <a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`glass-card-hover p-6 h-full ${styles.glow}`}>
        {/* Icon */}
        <div className={`w-12 h-12 rounded-xl ${styles.iconBg} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
          <Icon className="w-6 h-6 text-primary-foreground" />
        </div>
        
        {/* Content */}
        <h4 className="font-display text-lg font-bold text-foreground mb-2 group-hover:translate-x-1 transition-transform duration-300">
          {title}
        </h4>
        {description && (
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        )}
        
        {/* External link indicator */}
        <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-muted-foreground group-hover:text-foreground transition-colors">
          <ExternalLink className="w-3 h-3" />
          <span>Open Book</span>
        </div>
      </div>
    </a>
  );
};

export default BookCard;
