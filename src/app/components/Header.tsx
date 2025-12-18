export function Header() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-sm">
      <div className="max-w-[1270px] mx-auto px-6 py-8 flex items-center justify-between">
        <div className="text-white text-[20px]">FIGMA</div>
        <nav className="flex gap-8 md:gap-14">
          <button 
            onClick={() => scrollToSection('about')}
            className="text-white text-[20px] hover:opacity-70 transition-opacity"
          >
            ABOUT
          </button>
          <button 
            onClick={() => scrollToSection('portfolio')}
            className="text-white text-[20px] hover:opacity-70 transition-opacity"
          >
            PORTFOLIO
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="text-white text-[20px] hover:opacity-70 transition-opacity"
          >
            CONTACT US
          </button>
        </nav>
      </div>
    </header>
  );
}
