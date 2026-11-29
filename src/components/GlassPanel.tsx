import React from 'react';

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const GlassPanel: React.FC<GlassPanelProps> = ({ children, className = '', onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`rounded-3xl p-6 sm:p-8 text-white transition-all duration-300 shadow-2xl ${className}`}
      style={{
        background: 'rgba(15, 23, 42, 0.45)',
        backdropFilter: 'blur(40px) saturate(220%)',
        WebkitBackdropFilter: 'blur(40px) saturate(220%)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        boxShadow: '0 30px 60px rgba(0, 0, 0, 0.6), inset 0 1px 1.5px rgba(255, 255, 255, 0.4), 0 0 35px rgba(14, 165, 233, 0.25)',
      }}
    >
      {children}
    </div>
  );
};
