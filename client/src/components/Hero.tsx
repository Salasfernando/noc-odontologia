export default function Hero() {
  const whatsappUrl =
    'https://wa.me/5561984148510?text=Olá! Quero agendar minha avaliação na NOC Odontologia.';

  return (
    <section className="relative bg-gradient-to-br from-[#1a24d9] via-[#0d1495] to-[#020873] text-white py-20 md:py-25 overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-25">
        <div className="absolute top-0 right-0 w-96 h-96 bg-noc-vibrant-blue rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
      </div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-7">
            <div className="inline-block bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-semibold">
              Avaliação odontológica com foco em decisão segura
            </div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Sorria com confiança com um tratamento planejado para o seu caso.
            </h1>
            <p className="text-md text-gray-100 leading-relaxed max-w-xl">
              Na NOC Odontologia, você recebe avaliação completa, atendimento humanizado e orientação clara para escolher o melhor tratamento com segurança.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href={whatsappUrl}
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

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-white/15">
              <div className="bg-primary/30 rounded-xl p-4">
                <div className="text-2xl font-bold text-accent">15+ anos</div>
                <p className="text-sm text-gray-100">Experiência clínica</p>
              </div>
              
              <div className="bg-primary/30 rounded-xl p-4">
                <div className="text-2xl font-bold text-accent">+5 mil</div>
                <p className="text-sm text-gray-100">Atendimentos</p>
              </div>

              <div className="bg-primary/30 rounded-xl p-4">
                <div className="text-2xl font-bold text-accent">Águas Claras</div>
                <p className="text-sm text-gray-100">Fácil acesso</p>
              </div>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="hidden md:block relative">
            <div className="bg-gradient-to-br from-accent to-yellow-400 rounded-2xl p-1 shadow-2xl">
              <div className="bg-white rounded-xl h-96 flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <svg className="w-24 h-24 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p>Foto da equipe e estrutura</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-4 bg-accent text-accent-foreground p-4 rounded-xl shadow-lg max-w-xs">
              <p className="font-semibold">Avaliação completa em um único local</p>
              <p className="text-sm mt-1">Diagnóstico, planejamento e orientação de tratamento sem enrolação.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
