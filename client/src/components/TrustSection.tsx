const trustItems = [
  {
    title: "Atendimento humanizado",
    description:
      "Você entende cada etapa do tratamento e decide com segurança, sem pressa e sem dúvidas.",
  },
  {
    title: "Estrutura moderna",
    description:
      "Tecnologia atual para diagnóstico preciso, conforto no atendimento e previsibilidade de resultado.",
  },
  {
    title: "Localização fácil",
    description:
      "Clínica em Águas Claras com acesso simples, contato rápido e suporte via WhatsApp.",
  },
  {
    title: "Plano claro",
    description:
      "Avaliação com orientação objetiva sobre prioridades, custos e melhor caminho para o seu caso.",
  },
];

export default function TrustSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container">
        <div className="text-center mb-10">
          <p className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-3">
            CONFIANÇA DESDE O PRIMEIRO CONTATO
          </p>
          <h2 className="section-title">Por que pacientes escolhem a NOC para avaliar o sorriso</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item) => (
            <article key={item.title} className="bg-card border border-border rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-lg text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
