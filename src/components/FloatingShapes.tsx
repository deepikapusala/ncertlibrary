const FloatingShapes = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Coral blob - top left */}
      <div 
        className="floating-shape w-72 h-72 bg-coral/30 -top-20 -left-20 animate-float"
      />
      
      {/* Purple blob - top right */}
      <div 
        className="floating-shape w-64 h-64 bg-purple/25 top-20 -right-16 animate-float-delayed"
      />
      
      {/* Teal blob - bottom left */}
      <div 
        className="floating-shape w-80 h-80 bg-teal/20 bottom-10 -left-24 animate-float-slow"
      />
      
      {/* Golden blob - bottom right */}
      <div 
        className="floating-shape w-56 h-56 bg-golden/25 bottom-32 right-10 animate-float"
        style={{ animationDelay: '3s' }}
      />
      
      {/* Small accent shapes */}
      <div 
        className="floating-shape w-20 h-20 bg-mint/40 top-1/3 left-1/4 animate-float-delayed"
      />
      <div 
        className="floating-shape w-16 h-16 bg-sky/35 top-2/3 right-1/3 animate-float-slow"
      />
    </div>
  );
};

export default FloatingShapes;
