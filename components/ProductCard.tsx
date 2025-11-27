import React from 'react';
import { Product } from '../types';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group bg-racing-slate rounded-lg border border-gray-800 overflow-hidden hover:border-racing-red transition-all duration-300">
      <div className="relative h-64 overflow-hidden bg-white">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-racing-red text-white text-xs font-bold px-3 py-1 skew-x-[-10deg]">
          <span className="skew-x-[10deg]">{product.category}</span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-display font-bold text-white mb-2">{product.name}</h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>
        
        <div className="space-y-2 mb-6">
          {product.specs.slice(0, 2).map((spec, idx) => (
            <div key={idx} className="text-xs text-gray-500 flex items-center gap-2">
              <span className="w-1 h-1 bg-racing-neon rounded-full" />
              {spec}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-2xl font-bold text-racing-neon">${product.price.toFixed(2)}</span>
          <button className="bg-white hover:bg-gray-200 text-black p-3 rounded-full transition-colors">
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;