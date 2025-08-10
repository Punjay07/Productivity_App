import { useState } from "react";

interface ProductivityBotProps {
  onClick: () => void;
  isLoading?: boolean;
}

export default function ProductivityBot({ onClick, isLoading }: ProductivityBotProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    if (isLoading) return;
    
    setIsAnimating(true);
    onClick();
    
    setTimeout(() => {
      setIsAnimating(false);
    }, 300);
  };

  return (
    <div
      className={`
        w-32 h-32 gradient-primary rounded-full mx-auto cursor-pointer 
        transition-all duration-300 hover:scale-110 hover:rotate-3 
        flex items-center justify-center text-5xl border-4 border-white 
        shadow-2xl animate-bounce-gentle
        ${isAnimating ? 'scale-95' : ''}
        ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
      `}
      onClick={handleClick}
      data-testid="productivity-bot"
    >
      🤖
    </div>
  );
}
