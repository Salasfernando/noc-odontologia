import { Link } from 'wouter';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12">
        <div className="bg-white/10 rounded-2xl p-6 md:p-8 mb-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">Agende sua avaliação e dê o próximo passo com segurança</h3>
              <p className="opacity-90">Entre em contato agora e receba orientação clara para iniciar seu tratamento.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <a
                href="https://wa.me/5561984148510?text=Ola! Quero agendar minha avaliação na NOC Odontologia."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-center"
              >
                Agendar avaliação
              </a>
              <a
                href="tel:+556133568379"
                className="btn-secondary text-center"
              >
                Ligar agora
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">NOC Odontologia</h3>
            <p className="text-sm opacity-90">
              Clinica orientada a avaliação, planejamento personalizado e atendimento humanizado em Águas Claras.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Links Rápidos </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/tratamentos">
                  <a className="hover:text-accent transition-colors">Tratamentos</a>
                </Link>
              </li>
              <li>
                <a href="#diferenciais" className="hover:text-accent transition-colors">Diferenciais</a>
              </li>
              <li>
                <a href="#avaliacoes" className="hover:text-accent transition-colors">Avaliações</a>
              </li>
              <li>
                <a href="#contato" className="hover:text-accent transition-colors">Contato</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="tel:+556133568379"
                  className="hover:text-accent transition-colors"
                >
                  (61) 3356-8379
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/5561984148510?text=Ola! Quero agendar minha avaliação na NOC Odontologia."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  WhatsApp: (61) 98414-8510
                </a>
              </li>
              <li className="text-xs">
                QS 05 Rua 820 Lote 02 Loja 13<br />
                Águas Claras, Brasilia - DF
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-primary-foreground border-opacity-20 pt-8 flex flex-col md:flex-row items-center justify-between">
          <div className="flex gap-4 mb-4 md:mb-0">
            <a
              href="https://www.instagram.com/nocodontologiadf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-accent text-accent-foreground rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
              title="Instagram"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.322a1.44 1.44 0 110-2.881 1.44 1.44 0 010 2.881z" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/gruponoc"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-accent text-accent-foreground rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
              title="Facebook"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="flex flex-col text-center justify-center mt-4">
          <p className="text-sm opacity-90">
            © {currentYear} NOC Odontologia. Todos os direitos reservados.
          </p>
          <br />
          <p className="text-sm opacity-90">
            Desenvolvido por{' '}
            <a
              href="https://www.salastech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              Salas Tech Solutions
            </a>
            .
          </p>

        </div>

      </div>
    </footer>
  );
}
