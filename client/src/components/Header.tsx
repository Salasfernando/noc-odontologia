import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { treatmentCategories } from '@/data/treatments';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTreatmentOpen, setIsTreatmentOpen] = useState(false);
  const [isMobileTreatmentOpen, setIsMobileTreatmentOpen] = useState(false);
  const treatmentMenuRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Avaliações', href: '#avaliacoes' },
    { label: 'Contato', href: '#contato' },
  ];

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
    setIsMobileTreatmentOpen(false);
  };

  const whatsappUrl =
    "https://wa.me/5561984148510?text=" +
    encodeURIComponent("Ola! Quero agendar minha avaliação na NOC Odontologia.");

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (treatmentMenuRef.current && !treatmentMenuRef.current.contains(target)) {
        setIsTreatmentOpen(false);
      }
    };

    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur shadow-md">
        <div className="container flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-3 hover:opacity-90 transition-opacity" aria-label="NOC Odontologia - Inicio">
              <img
                src="/logo.jpg"
                alt="Logo NOC Odontologia"
                className="h-11 w-11 rounded-full object-cover shadow-md"
              />
              <span className="hidden sm:inline text-lg font-bold text-primary">
                NOC
                <br />
                <span className="text-accent">Odontologia</span>
              </span>
            </a>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <div
              ref={treatmentMenuRef}
              className="relative"
            >
              <button
                type="button"
                className="inline-flex items-center gap-2 text-foreground hover:text-accent font-medium transition-colors"
                onClick={() => setIsTreatmentOpen((value) => !value)}
                aria-expanded={isTreatmentOpen}
                aria-haspopup="menu"
              >
                Tratamentos
                <svg
                  className={`h-4 w-4 transition-transform ${isTreatmentOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isTreatmentOpen && (
                <div className="absolute left-0 top-full pt-2 z-50">
                  <div className="w-[960px] max-w-[90vw] rounded-2xl border border-border bg-white p-6 shadow-2xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {treatmentCategories.map((group) => (
                        <div key={group.slug}>
                          <Link href={`/tratamentos/${group.slug}`}>
                            <a
                              className="inline-block text-sm font-bold text-primary mb-3 hover:text-accent transition-colors"
                              onClick={() => setIsTreatmentOpen(false)}
                            >
                              {group.name}
                            </a>
                          </Link>
                          <ul className="space-y-2">
                            {group.items.map((item) => (
                              <li key={item.slug}>
                                <Link href={`/tratamentos/${item.slug}`}>
                                  <a
                                    className="text-sm text-foreground/90 hover:text-accent transition-colors"
                                    onClick={() => setIsTreatmentOpen(false)}
                                  >
                                    {item.name}
                                  </a>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-foreground hover:text-accent font-medium transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Agende sua avaliação
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden border-t border-border bg-card">
            <div className="container py-4 flex flex-col gap-4">
              <button
                type="button"
                className="flex items-center justify-between text-foreground hover:text-accent font-medium transition-colors py-2"
                onClick={() => setIsMobileTreatmentOpen((value) => !value)}
                aria-expanded={isMobileTreatmentOpen}
              >
                Tratamentos
                <svg
                  className={`h-4 w-4 transition-transform ${isMobileTreatmentOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isMobileTreatmentOpen && (
                <div className="rounded-xl border border-border bg-white p-4 space-y-4 max-h-[55vh] overflow-y-auto">
                  {treatmentCategories.map((group) => (
                    <div key={group.slug}>
                      <Link href={`/tratamentos/${group.slug}`}>
                        <a
                          className="text-xs uppercase tracking-wide font-bold text-primary mb-2 block hover:text-accent transition-colors"
                          onClick={closeMobileMenu}
                        >
                          {group.name}
                        </a>
                      </Link>
                      <ul className="space-y-1">
                        {group.items.map((item) => (
                          <li key={item.slug}>
                            <Link href={`/tratamentos/${item.slug}`}>
                              <a
                                className="text-sm text-foreground/90 hover:text-accent transition-colors block py-1"
                                onClick={closeMobileMenu}
                              >
                                {item.name}
                              </a>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-foreground hover:text-accent font-medium transition-colors block py-2"
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-center"
                onClick={closeMobileMenu}
              >
                Agendar avaliação
              </a>

            </div>
          </nav>
        )}
      </header>

    </>
  );
}
