import { blogPosts } from '@/data/blog';
import { Link } from 'wouter';

export default function BlogHighlights() {
  return (
    <section className="py-16 bg-white">
      <div className="container">
        <div className="text-center mb-10">
          
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Conteúdos para aprofundar sua decisão</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Blog com dicas, orientações e informações para ajudar você a entender melhor as opções de tratamento e tomar a decisão mais segura para o seu sorriso.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <article key={post.slug} className="bg-card border border-border rounded-xl p-6">
              <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-2">{post.readingTime}</p>
              <h3 className="font-bold text-foreground mb-2">{post.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`}>
                <a className="text-accent font-semibold hover:opacity-80 transition-opacity">
                  Ler conteúdo completo
                </a>
              </Link>
            </article>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/blog">
            <a className="btn-secondary inline-flex">Ver todos os temas do blog</a>
          </Link>
        </div>
      </div>
    </section>
  );
}
