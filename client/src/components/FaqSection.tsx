const questions = [
  {
    question: "A avaliação e obrigatória antes de iniciar tratamento?",
    answer:
      "Sim. A avaliação permite entender seu caso com precisão e montar um plano seguro, sem improviso.",
  },
  {
    question: "A clínica oferece opções de pagamento e parcelamento?",
    answer:
      "Durante a avaliação, nossa equipe apresenta as possibilidades de pagamento de acordo com o plano indicado.",
  },
  {
    question: "Quanto tempo dura um tratamento odontológico?",
    answer:
      "Depende da complexidade. Na avaliação você recebe previsão de etapas, prazos e prioridades para o seu objetivo.",
  },
  {
    question: "Tenho medo de dentista. O atendimento e acolhedor?",
    answer:
      "Sim. O atendimento é humanizado, com explicações claras e ritmo adequado para que você se sinta seguro.",
  },
  {
    question: "Posso falar pelo WhatsApp antes de agendar?",
    answer:
      "Pode. Nosso WhatsApp é um canal direto para tirar dúvidas e definir o melhor próximo passo.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="py-20 md:py-24 bg-gray-50">
      <div className="container max-w-4xl">
        <div className="text-center mb-10">

          <h2 className="section-title">Dúvidas comuns antes de agendar avaliação</h2>
        </div>

        <div className="space-y-4">
          {questions.map((item) => (
            <details key={item.question} className="bg-white border border-border rounded-xl p-5 group">
              <summary className="font-semibold text-foreground cursor-pointer list-none flex items-center justify-between">
                {item.question}
                <span className="text-accent transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
