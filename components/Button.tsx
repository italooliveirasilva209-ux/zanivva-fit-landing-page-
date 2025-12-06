import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
  pulse?: boolean;
  href?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  pulse = false,
  className = '',
  href,
  ...props 
}) => {
  const baseClasses = "inline-flex items-center justify-center font-bold uppercase tracking-wider transition-all duration-300 rounded-lg py-4 px-8 text-lg shadow-lg transform hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-brand-orange text-white hover:bg-orange-700 focus:ring-orange-500",
    secondary: "bg-green-600 text-white hover:bg-green-700 focus:ring-green-500",
    outline: "border-2 border-white text-white hover:bg-white hover:text-brand-orange"
  };

  const widthClass = fullWidth ? "w-full" : "";
  const pulseClass = pulse ? "animate-pulse-fast" : "";

  const combinedClasses = `${baseClasses} ${variants[variant]} ${widthClass} ${pulseClass} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedClasses}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};