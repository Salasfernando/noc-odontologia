import Footer from '@/components/Footer';
import Header from '@/components/Header';
import {
  findCategoryBySlug,
  findItemBySlug,
  treatmentCategories,
} from '@/data/treatments';
import { Link, useParams } from 'wouter';

export default function TreatmentsPage() {
  const params = useParams<{ slug?: string }>();
  const slug = params?.slug;

  const category = slug ? findCategoryBySlug(slug) : null;
  const itemResult = slug && !category ? findItemBySlug(slug) : null;

  const renderOverview = () => (
    <>
      <div className="text-center mb-12">
        <p className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-4">
          TODOS OS TRATAMENTOS
        </p>
        <h1 className="section-title">Escolha a área do seu interesse</h1>
        <p className="section-subtitle">
          Navegue por categorias e encontre o tratamento ideal para o seu caso.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {treatmentCategories.map((currentCategory) => (
          <section key={currentCategory.slug} className="bg-card border border-border rounded-2xl p-6">
            <Link href={`/tratamentos/${currentCategory.slug}`}>
              <a className="text-2xl font-bold text-primary hover:text-accent transition-colors">
                {currentCategory.name}
              </a>
            </Link>
            <p className="text-muted-foreground mt-3 mb-5">{currentCategory.description}</p>

            <ul className="space-y-2">
              {currentCategory.items.map((item) => (
                <li key={item.slug}>
                  <Link href={`/tratamentos/${item.slug}`}>
                    <a className="text-foreground hover:text-accent transition-colors">
                      {item.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );

  const renderCategory = () => {
    if (!category) return null;

    return (
      <section className="max-w-4xl mx-auto">
        <p className="text-sm font-semibold text-accent mb-3">Categoria de Tratamentos</p>
        <h1 className="section-title">{category.name}</h1>
        <p className="section-subtitle">{category.description}</p>

        <div className="bg-card border border-border rounded-2xl p-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Subcategorias</h2>
          <ul className="space-y-3">
            {category.items.map((item) => (
              <li key={item.slug}>
                <Link href={`/tratamentos/${item.slug}`}>
                  <a className="text-foreground hover:text-accent transition-colors font-medium">
                    {item.name}
                  </a>
                </Link>
                <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  };

  const renderItem = () => {
    if (!itemResult) return null;

    return (
      <section className="max-w-4xl mx-auto">
        <p className="text-sm font-semibold text-accent mb-3">Subcategoria de Tratamento</p>
        <h1 className="section-title">{itemResult.item.name}</h1>
        <p className="section-subtitle">{itemResult.item.description}</p>

        <div className="bg-card border border-border rounded-2xl p-6">
          <p className="text-sm text-muted-foreground mb-2">Categoria</p>
          <Link href={`/tratamentos/${itemResult.category.slug}`}>
            <a className="font-semibold text-primary hover:text-accent transition-colors">
              {itemResult.category.name}
            </a>
          </Link>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <article className="bg-white border border-border rounded-xl p-4">
              <h3 className="font-bold text-foreground mb-3">Benefícios</h3>
              <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
                {itemResult.item.benefits.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </article>

            <article className="bg-white border border-border rounded-xl p-4">
              <h3 className="font-bold text-foreground mb-3">Como funciona</h3>
              <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
                {itemResult.item.howItWorks.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </article>

            <article className="bg-white border border-border rounded-xl p-4">
              <h3 className="font-bold text-foreground mb-3">Cuidados do tratamento</h3>
              <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
                {itemResult.item.care.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </article>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href="#agendar" className="btn-primary text-center">
              Agendar avaliação
            </a>
            <a
              href="https://wa.me/5561984148510?text=Olá! Quero agendar minha avaliação na NOC Odontologia."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-center"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>
    );
  };

  const renderNotFound = () => (
    <section className="max-w-3xl mx-auto text-center">
      <h1 className="section-title">Tratamento não encontrado</h1>
      <p className="section-subtitle">
        O link acessado não corresponde a uma categoria ou subcategoria cadastrada.
      </p>
      <Link href="/tratamentos">
        <a className="btn-primary inline-block">Ver todos os tratamentos</a>
      </Link>
    </section>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-16 bg-white">
        <div className="container">
          {!slug && renderOverview()}
          {slug && category && renderCategory()}
          {slug && !category && itemResult && renderItem()}
          {slug && !category && !itemResult && renderNotFound()}
        </div>
      </main>
      <Footer />
    </div>
  );
}
