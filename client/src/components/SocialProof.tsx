const testimonials = [
  {
    name: "Mariana R.",
    text: "Cheguei insegura e sai com um plano claro de tratamento. Atendimento excelente do inicio ao fim.",
  },
  {
    name: "Carlos P.",
    text: "Avaliação detalhada, explicação simples e muita confiança para iniciar meu tratamento.",
  },
  {
    name: "Luciana S.",
    text: "Equipe atenciosa, clinica organizada e resultado que melhorou minha autoestima.",
  },
];

const trustNumbers = [
  { value: "+5.000", label: "atendimentos realizados" },
  { value: "15+", label: "anos de mercado" },
  { value: "4.9/5", label: "avaliação media" },
  { value: "Águas Claras", label: "localizacao estratégica" },
];

export default function SocialProof() {
  return (
    <section id="avaliacoes" className="py-20 md:py-24 bg-gray-50">
      <div className="container">
        <div className="text-center mb-12">
          <p className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-4">
            PROVA SOCIAL E CREDIBILIDADE
          </p>
          <h2 className="section-title">Resultados e experiencias que geram confiança</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {trustNumbers.map((item) => (
            <article key={item.label} className="bg-white border border-border rounded-xl p-5 text-center">
              <p className="text-2xl font-bold text-primary">{item.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{item.label}</p>
            </article>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <article key={item.name} className="bg-white border border-border rounded-xl p-6 shadow-sm">
              <p className="text-muted-foreground leading-relaxed mb-4">"{item.text}"</p>
              <p className="font-bold text-foreground">{item.name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
