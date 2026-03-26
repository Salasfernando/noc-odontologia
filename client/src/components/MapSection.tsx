export default function MapSection() {
  return (
    <section id="contato" className="py-20 md:py-24 bg-white">
      <div className="container">
        <div className="relative mb-10 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0a1499] via-[#1a24d9] to-[#0c1270] p-8 text-white text-center shadow-xl">
          <div className="pointer-events-none absolute -left-24 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-[#2d45ff]/35 blur-3xl"></div>
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#5d70ff]/25 blur-3xl"></div>

          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Agende sua avaliação e dê o próximo passo com segurança</h2>
            <p className="text-white/90 max-w-3xl mx-auto mb-6">
              Nossa equipe está pronta para orientar seu caso com clareza e definir o melhor plano para o seu sorriso.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/5561984148510?text=Olá! Quero agendar minha avaliação na NOC Odontologia."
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Contact Info */}
          <div>
            <div className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-4">
              LOCALIZAÇÃO
            </div>
            <h2 className="section-title">Contato direto e localização da clínica</h2>
            <p className="section-subtitle">
              Atendimento em Águas Claras, Brasília, com fácil acesso e suporte rápido para agendamento.
            </p>

            <div className="space-y-6 mt-8">
              {/* Address */}
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Endereço</h4>
                  <p className="text-muted-foreground">
                    QS 05 Rua 820 Lote 02 Loja 13<br />
                    Águas Claras, Brasília - DF, 71.957-540
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Telefone</h4>
                  <p className="text-muted-foreground">
                    <a href="tel:+556133568379" className="hover:text-accent transition-colors">
                      (61) 3356-8379
                    </a>
                  </p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-accent" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.255.949c-1.283.573-2.466 1.462-3.207 2.603-.741 1.14-1.17 2.505-1.17 3.993 0 1.488.429 2.853 1.17 3.993.741 1.14 1.924 2.03 3.207 2.603 1.283.573 2.708.949 4.255.949h.004c1.547 0 2.972-.376 4.255-.949 1.283-.573 2.466-1.462 3.207-2.603.741-1.14 1.17-2.505 1.17-3.993 0-1.488-.429-2.853-1.17-3.993-.741-1.14-1.924-2.03-3.207-2.603-1.283-.573-2.708-.949-4.255-.949z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">WhatsApp</h4>
                  <p className="text-muted-foreground">
                    <a
                      href="https://wa.me/5561984148510?text=Olá! Quero agendar minha avaliação na NOC Odontologia."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-accent transition-colors"
                    >
                      (61) 98414-8510
                    </a>
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Horário de Atendimento</h4>
                  <p className="text-muted-foreground">
                    Segunda a Sexta: 8h - 18h<br />
                    Sábado: 8h - 14h
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Google Map */}
          <div className="rounded-2xl overflow-hidden shadow-xl h-96 border border-border bg-white">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.0544139221033!2d-48.03822312508782!3d-15.853737184794936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935a33242c4999bb%3A0x14e2fb7703ed9dd4!2sNOC%20Odontologia!5e0!3m2!1spt-BR!2sbr!4v1774022147488!5m2!1spt-BR!2sbr"
              title="Mapa de localização NOC Odontologia no Google Maps"
              width="600"
              height="450"
              className="h-full w-full"
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
