interface PageHeaderProps {
  title: string;
  subtitle?: string;
  gradient?: "coral" | "teal" | "purple";
}

const gradientClasses = {
  coral: "gradient-text",
  teal: "gradient-text-teal",
  purple: "gradient-text-purple",
};

const PageHeader = ({ title, subtitle, gradient = "coral" }: PageHeaderProps) => {
  return (
    <div className="text-center mb-12 animate-slide-up">
      <h1 className={`font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 ${gradientClasses[gradient]}`}>
        {title}
      </h1>
      {subtitle && (
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default PageHeader;
