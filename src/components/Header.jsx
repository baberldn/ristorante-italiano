const Header = () => {
  return (
    <header className="bg-warm-white border-b border-gold/30 backdrop-blur-sm bg-warm-white/95 shadow-sm">
      <div className="w-full px-4 md:px-6 py-8 md:py-12">
        <div className="text-center max-w-4xl mx-auto">
          {/* Decorative Top Line */}
          <div className="flex items-center justify-center mb-6">
            <div className="w-12 md:w-16 h-px bg-gold"></div>
            <div className="mx-3 text-gold text-xl md:text-2xl">✦</div>
            <div className="w-12 md:w-16 h-px bg-gold"></div>
          </div>

          {/* Restaurant Name */}
          <h1 className="font-display text-4xl md:text-6xl font-semibold text-dark-olive mb-3 tracking-wide">
            Bella Trattoria
          </h1>

          {/* Italian Subtitle */}
          <p className="font-serif text-base md:text-xl text-terracotta italic mb-4 tracking-wide">
            Cucina Italiana Autentica
          </p>

          {/* Decorative Bottom Line */}
          <div className="flex items-center justify-center mt-6">
            <div className="w-8 md:w-12 h-px bg-gold"></div>
            <div className="mx-2 flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-olive"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-terracotta"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-burgundy"></span>
            </div>
            <div className="w-8 md:w-12 h-px bg-gold"></div>
          </div>

          {/* Subtle Tagline */}
          <p className="text-xs md:text-sm text-olive/70 mt-4 font-light tracking-widest uppercase">
            Dal 1987 • Since 1987
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;
