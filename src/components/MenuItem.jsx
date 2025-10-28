import { useState } from 'react';

const MenuItem = ({ item }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="group cursor-pointer transition-all duration-300 hover:scale-[1.02] flex flex-col h-full">
      {/* Image Container with Border */}
      <div className="relative aspect-square overflow-hidden bg-warm-white mb-4 border-2 border-gold/20 group-hover:border-terracotta/40 transition-all duration-300">
        {!imageError ? (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-warm-white to-cream">
            <div className="text-5xl mb-2 text-olive/30">🍝</div>
            <p className="font-serif text-xs text-olive/50 italic">{item.nameIt}</p>
          </div>
        )}

        {/* Overlay for popular items */}
        {item.popular && (
          <div className="absolute top-3 right-3 bg-burgundy text-white px-2.5 py-1 text-[10px] tracking-wider uppercase font-light">
            Popolare
          </div>
        )}

        {/* Vegetarian/Vegan Badge with Tooltip */}
        {item.vegetarian && (
          <div className="absolute top-3 left-3 group/diet">
            <div className="bg-olive text-white w-8 h-8 rounded-full flex items-center justify-center text-sm shadow-md">
              {item.vegan ? '🌱' : '🥗'}
            </div>
            {/* Tooltip */}
            <div className="absolute left-10 top-0 bg-dark-olive text-white px-2 py-1 rounded text-[10px] whitespace-nowrap opacity-0 group-hover/diet:opacity-100 transition-opacity pointer-events-none shadow-lg z-10">
              {item.vegan ? 'Vegan' : 'Vejetaryen'}
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="px-1 flex flex-col flex-grow">
        {/* Upper Content - flexible */}
        <div className="space-y-2.5">
          {/* Italian Name */}
          <h3 className="font-serif text-lg md:text-xl text-dark-olive italic font-medium tracking-wide leading-tight">
            {item.nameIt}
          </h3>

          {/* Turkish Name & Price */}
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-xs md:text-sm text-olive/80 font-light">
              {item.name}
            </p>
            <span className="px-2.5 py-1 bg-terracotta/10 text-terracotta font-medium text-sm rounded-md whitespace-nowrap">
              ₺{item.price}
            </span>
          </div>

          {/* Portion & Prep Time */}
          {(item.portion || item.prepTime) && (
            <div className="flex items-center gap-3 text-[10px] text-olive/60">
              {item.portion && (
                <span className="flex items-center gap-1">
                  <span>🍽️</span> {item.portion}
                </span>
              )}
              {item.prepTime && (
                <span className="flex items-center gap-1">
                  <span>⏱️</span> {item.prepTime}
                </span>
              )}
            </div>
          )}

          {/* Description */}
          <p className="text-xs text-gray-600 font-light leading-relaxed line-clamp-2">
            {item.description}
          </p>

          {/* Italian Description */}
          <p className="font-serif text-[11px] text-olive/60 italic leading-relaxed line-clamp-2">
            {item.descriptionIt}
          </p>

          {/* Ingredients */}
          {item.ingredients && item.ingredients.length > 0 && (
            <div className="pt-1">
              <p className="text-[10px] text-olive/50 font-light line-clamp-1">
                <span className="font-medium">İçindekiler:</span> {item.ingredients.slice(0, 4).join(', ')}
                {item.ingredients.length > 4 && '...'}
              </p>
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 pt-2 min-h-[24px]">
            {item.spicy && (
              <span className="text-[10px] px-2 py-0.5 bg-burgundy/10 text-burgundy rounded-full">🌶️ Piccante</span>
            )}
            {item.premium && (
              <span className="text-[10px] px-2 py-0.5 bg-gold/20 text-dark-olive rounded-full">✦ Premium</span>
            )}
          </div>
        </div>

        {/* Allergens - Always at bottom */}
        {item.allergens && item.allergens.length > 0 && (
          <div className="pt-3 border-t border-gold/10 mt-auto">
            <p className="text-[10px] text-burgundy/70 font-light leading-relaxed">
              <span className="font-medium">Alerjenler:</span> {item.allergens.join(', ')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuItem;
