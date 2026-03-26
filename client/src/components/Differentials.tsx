const differentials = [
  "Equipe experiente para casos simples e complexos",
  "Planejamento personalizado com foco em resultado real",
  "Acompanhamento proximo durante todo o tratamento",
  "Transparência em tempo, etapas e investimento",
];

export default function Differentials() {
  return (
    <section id="diferenciais" className="py-20 md:py-24 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>

            <h2 className="section-title">Por que escolher a NOC e por que agir agora</h2>
            <p className="section-subtitle">
              Quanto antes você avalia o seu caso, mais rápido evita pioras e encontra o tratamento certo para o seu momento.
            </p>
            <a
              href="https://wa.me/5561984148510?text=Ola! Quero agendar minha avaliação na NOC Odontologia."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-block"
            >
              Agendar avaliação agora
            </a>
          </div>

          <div className="grid gap-4">
            {differentials.map((item) => (
              <div key={item} className="bg-card border border-border rounded-xl p-5 flex gap-3 items-start">
                <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-bold">
                  ✓
                </span>
                <p className="text-foreground font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
