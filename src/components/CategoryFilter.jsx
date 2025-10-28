import { categoryTranslations } from '../data/menuData';

const CategoryFilter = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="bg-warm-white/95 border-b border-gold/30 sticky top-0 z-40 backdrop-blur-md shadow-sm">
      <div className="w-full px-4 md:px-6 py-5 md:py-7">
        {/* Decorative Top Line */}
        <div className="italian-divider mb-5 md:mb-6"></div>

        <div className="flex gap-3 md:gap-5 overflow-x-auto pb-2 scrollbar-hide md:justify-center max-w-6xl mx-auto">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            const translation = categoryTranslations[category];

            return (
              <button
                key={category}
                onClick={() => onCategoryChange(category)}
                className={`group relative flex flex-col items-center gap-1.5 whitespace-nowrap transition-all duration-300 flex-shrink-0 px-3 py-2 ${
                  isActive ? 'scale-105' : 'hover:scale-105'
                }`}
              >
                {/* Italian Name */}
                <span
                  className={`font-serif text-sm md:text-base tracking-wide transition-all duration-300 ${
                    isActive
                      ? 'text-terracotta font-medium italic'
                      : 'text-olive/60 font-normal group-hover:text-olive'
                  }`}
                >
                  {translation.it}
                </span>

                {/* Turkish Name */}
                <span
                  className={`text-[10px] md:text-xs tracking-wider transition-all duration-300 ${
                    isActive
                      ? 'text-dark-olive font-light'
                      : 'text-gray-400 group-hover:text-gray-500'
                  }`}
                >
                  {translation.tr}
                </span>

                {/* Active Indicator */}
                <div
                  className={`absolute -bottom-2 left-1/2 -translate-x-1/2 transition-all duration-300 ${
                    isActive
                      ? 'w-full h-0.5 bg-gradient-to-r from-transparent via-terracotta to-transparent'
                      : 'w-0 h-0.5 bg-terracotta'
                  }`}
                ></div>

                {/* Decorative Dot for Active */}
                {isActive && (
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-terracotta"></div>
                )}
              </button>
            );
          })}
        </div>

        {/* Decorative Bottom Line */}
        <div className="italian-divider mt-5 md:mt-6"></div>
      </div>
    </div>
  );
};

export default CategoryFilter;
