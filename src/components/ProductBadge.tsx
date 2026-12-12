import React from 'react';
import type { ProductItem } from '../types';

interface ProductBadgeProps {
  product: Pick<ProductItem, 'name' | 'iconUrl' | 'badgeText' | 'accentColor' | 'gradientClass'>;
  size?: 'sm' | 'md' | 'lg';
}

export const ProductBadge: React.FC<ProductBadgeProps> = ({ product, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-10 h-10 rounded-xl text-sm',
    md: 'w-12 h-12 rounded-2xl text-base',
    lg: 'w-16 h-16 rounded-2xl text-xl',
  }[size];

  if (product.iconUrl) {
    return (
      <div
        className={`${sizeClasses} relative shrink-0 overflow-hidden bg-slate-900/90 border border-white/15 shadow-md flex items-center justify-center`}
      >
        <img
          src={product.iconUrl}
          alt={`${product.name} icon`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClasses} relative shrink-0 overflow-hidden bg-gradient-to-br ${product.gradientClass} border border-white/15 shadow-md flex items-center justify-center font-extrabold tracking-tight`}
      style={{ color: product.accentColor }}
    >
      <span>{product.badgeText}</span>
    </div>
  );
};
