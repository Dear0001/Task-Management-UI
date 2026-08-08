import React from 'react';

const VARIANT_STYLES = {
  primary: 'bg-primary text-white hover:bg-blue-600',
  ghost: 'bg-white text-gray_slate border border-primary border-opacity-30 hover:bg-gray-50',
  outline: 'bg-transparent text-primary border border-primary',
};

export default function ActionButton({ children, onClick, variant = 'primary', type = 'button', className = '' }) {
  const variantClass = VARIANT_STYLES[variant] || VARIANT_STYLES.primary;
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-[98px] h-[32px] flex items-center justify-center rounded-[50px] text-paragraph14_medium px-3 py-1 ${variantClass} ${className}`}
    >
      {children}
    </button>
  );
}
