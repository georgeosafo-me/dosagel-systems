import React from 'react';
import type { ProductItem } from '../types';

interface ProductBadgeProps {
  product: Pick<ProductItem, 'name' | 'iconUrl' | 'monogram' | 'monogramTone'>;
  size?: 'sm' | 'md' | 'lg';
}

export const ProductBadge: React.FC<ProductBadgeProps> = ({ product, size = 'md' }) => {
  const dims = {
    sm: 'w-10 h-10 rounded-xl text-xs',
    md: 'w-12 h-12 rounded-xl text-sm',
    lg: 'w-16 h-16 rounded-2xl text-lg',
  }[size];

  if (product.iconUrl) {
    return (
      <div
        className={`${dims} shrink-0 overflow-hidden border border-dosagel-line dark:border-dosagel-darkLine bg-white dark:bg-dosagel-darkBg flex items-center justify-center`}
      >
        <img
          src={product.iconUrl}
          alt={`${product.name} logo`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`${dims} ${product.monogramTone} shrink-0 border border-black/10 dark:border-white/10 flex items-center justify-center font-display font-bold tracking-tight`}
    >
      <span>{product.monogram}</span>
    </div>
  );
};
