export default function ConversionSection() {
  const whatsappUrl =
    "https://wa.me/5561984148510?text=" +
    encodeURIComponent("Ola! Quero agendar minha avaliação na NOC Odontologia.");

  return (
    <section id="agendar" className="py-20 md:py-24 bg-white">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center">
          
          <h2 className="section-title">Agende sua avaliação</h2>
          <p className="section-subtitle">
            Fale com a equipe agora mesmo para receber orientação clara sobre o melhor tratamento para o seu caso.
          </p>

          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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
          </div>
        </div>
      </div>
    </section>
  );
}
