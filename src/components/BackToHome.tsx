import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BackToHomeProps {
  showBackButton?: boolean;
  backTo?: string;
  backLabel?: string;
}

const BackToHome = ({ showBackButton = true, backTo, backLabel }: BackToHomeProps) => {
  return (
    <div className="flex items-center gap-3 mb-8">
      <Link to="/">
        <Button variant="glass" size="lg" className="gap-2 font-display">
          <Home className="w-5 h-5" />
          <span className="hidden sm:inline">Home</span>
        </Button>
      </Link>
      
      {showBackButton && backTo && (
        <Link to={backTo}>
          <Button variant="outline" size="lg" className="gap-2">
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">{backLabel || "Back"}</span>
          </Button>
        </Link>
      )}
    </div>
  );
};

export default BackToHome;
