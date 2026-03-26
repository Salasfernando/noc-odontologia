import { Link } from 'wouter';
import { findItemBySlug } from '@/data/treatments';

const featuredServices = [
  {
    id: 1,
    slug: 'clareamento-dental',
    icon: '✨',
    cta: 'Quero clarear meu sorriso',
  },
  {
    id: 2,
    slug: 'implantes-dentarios',
    icon: '🦷',
    cta: 'Quero saber sobre implantes',
  },
  {
    id: 3,
    slug: 'alinhadores-invisiveis',
    icon: '📐',
    cta: 'Quero alinhar meus dentes',
  },
  {
    id: 4,
    slug: 'lentes-de-contato-dental',
    icon: '💎',
    cta: 'Quero avaliar lentes dentais',
  },
  {
    id: 5,
    slug: 'prevencao-odontologica',
    icon: '🔍',
    cta: 'Quero fazer check-up',
  },
  {
    id: 6,
    slug: 'restauracoes-dentarias',
    icon: '🎯',
    cta: 'Quero entender meu plano',
  },
];

export default function Services() {
  const getWhatsappLink = (cta: string) =>
    `https://wa.me/5561984148510?text=${encodeURIComponent(`Olá! ${cta} e agendar minha avaliação na NOC Odontologia.`)}`;

  const services = featuredServices.reduce<Array<{
    id: number;
    slug: string;
    icon: string;
    cta: string;
    title: string;
    description: string;
    benefits: string[];
    howItWorks: string[];
    care: string[];
  }>>((acc, service) => {
      const result = findItemBySlug(service.slug);
      if (!result) return acc;

      acc.push({
        ...service,
        title: result.item.name,
        description: result.item.description,
        benefits: result.item.benefits,
        howItWorks: result.item.howItWorks,
        care: result.item.care,
      });

      return acc;
    }, []);

  return (
    <section id="tratamentos" className="py-20 md:py-28 bg-gray-50">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-4">
            TRATAMENTOS ESTRATÉGICOS
          </div>
          <h2 className="section-title">Tratamentos apresentados como solução para o seu caso</h2>
          <p className="section-subtitle">
            Cada atendimento começa por avaliação e plano individual. Sem fórmula pronta, sem decisão no escuro.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <article key={service.id} className="card-service group">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {service.description}
                </p>

                <div className="space-y-2 mb-5 text-sm text-muted-foreground">
                  <p>
                    <span className="font-semibold text-foreground">Benefício:</span> {service.benefits[0]}
                  </p>
                  <p>
                    <span className="font-semibold text-foreground">Como funciona:</span> {service.howItWorks[0]}
                  </p>
                  <p>
                    <span className="font-semibold text-foreground">Cuidados:</span> {service.care[0]}
                  </p>
                </div>

                <Link href={`/tratamentos/${service.slug}`}>
                  <a className="inline-flex items-center text-primary font-semibold hover:text-accent transition-colors mb-4">
                    Ver detalhes do tratamento
                  </a>
                </Link>

                <a
                  href={getWhatsappLink(service.cta)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-accent font-semibold group-hover:translate-x-1 transition-transform"
                >
                  {service.cta}
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
            </article>
          ))}
        </div>

        {/* CTA Section */}
        <div className="relative mt-16 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0a1499] via-[#1a24d9] to-[#0c1270] p-8 md:p-12 text-white text-center shadow-xl">
          <div className="pointer-events-none absolute -left-24 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-[#2d45ff]/35 blur-3xl"></div>
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#5d70ff]/25 blur-3xl"></div>

          <div className="relative">
            <h3 className="text-3xl font-bold mb-4">Quero entender o melhor tratamento para meu caso</h3>
            <p className="text-lg mb-6 text-white/90">
              Fale com a equipe, tire suas dúvidas e agende sua avaliação com orientação clara.
            </p>
            <a
              href="https://wa.me/5561984148510?text=Ola! Quero entender o melhor tratamento para meu caso e agendar avaliação."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block btn-primary"
            >
              Falar com especialista
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
