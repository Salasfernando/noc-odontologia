import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { blogPosts, findBlogPostBySlug, type BlogPost } from '@/data/blog';
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import { Link, useParams } from 'wouter';

const whatsappUrl =
  'https://wa.me/5561984148510?text=' +
  encodeURIComponent('Olá! Quero agendar minha avaliação na NOC Odontologia.');
const siteBaseUrl = 'https://nocodontologiadf.com.br';

function getShareLinks(post: BlogPost) {
  const postUrl = `${siteBaseUrl}/blog/${post.slug}`;
  const encodedUrl = encodeURIComponent(postUrl);
  const encodedText = encodeURIComponent(`${post.title} | NOC Odontologia`);

  return {
    whatsapp: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
  };
}

export default function BlogPage() {
  const params = useParams<{ slug?: string }>();
  const slug = params?.slug;
  const currentPost = slug ? findBlogPostBySlug(slug) : null;

  const renderBlogList = () => (
    <>
      <div className="text-center mb-12">
        <p className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-4">
          BLOG NOC ODONTOLOGIA
        </p>
        <h1 className="section-title">Conteúdos completos para orientar sua decisão</h1>
        <p className="section-subtitle">
          Acesse guias detalhados sobre implantes, ortodontia e clareamento para entender indicações,
          etapas e cuidados de cada tratamento.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <article key={post.slug} className="bg-card border border-border rounded-2xl p-6 flex flex-col">
            {(() => {
              const shareLinks = getShareLinks(post);

              return (
                <>
                  <h2 className="text-xl font-bold text-foreground mb-3">{post.title}</h2>
                  <p className="text-muted-foreground mb-4 flex-1">{post.excerpt}</p>
                  <p className="text-xs text-muted-foreground mb-4">{post.updatedAt}</p>

                  <div className="mb-4">
                    <p className="text-xs font-semibold text-foreground mb-2">Compartilhar tema:</p>
                    <div className="flex items-center gap-2">
                      <a
                        href={shareLinks.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Compartilhar ${post.title} no WhatsApp`}
                        className="h-9 w-9 rounded-full bg-[#25d366] text-white inline-flex items-center justify-center hover:opacity-90 transition-opacity"
                      >
                        <FaWhatsapp className="h-4 w-4" />
                      </a>
                      <a
                        href={shareLinks.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Compartilhar ${post.title} no Facebook`}
                        className="h-9 w-9 rounded-full bg-[#1877f2] text-white inline-flex items-center justify-center hover:opacity-90 transition-opacity"
                      >
                        <FaFacebookF className="h-4 w-4" />
                      </a>
                      <a
                        href={shareLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Compartilhar ${post.title} no LinkedIn`}
                        className="h-9 w-9 rounded-full bg-[#0a66c2] text-white inline-flex items-center justify-center hover:opacity-90 transition-opacity"
                      >
                        <FaLinkedinIn className="h-4 w-4" />
                      </a>
                      <a
                        href={shareLinks.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Compartilhar ${post.title} no X`}
                        className="h-9 w-9 rounded-full bg-[#111827] text-white inline-flex items-center justify-center hover:opacity-90 transition-opacity"
                      >
                        <FaTwitter className="h-4 w-4" />
                      </a>
                    </div>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <a className="btn-secondary text-center">Ler conteúdo completo</a>
                  </Link>
                </>
              );
            })()}
          </article>
        ))}
      </div>
    </>
  );

  const renderBlogPost = () => {
    if (!currentPost) return null;
    const shareLinks = getShareLinks(currentPost);

    return (
      <article className="max-w-4xl mx-auto">
        <p className="text-sm font-semibold text-accent mb-3">Blog NOC Odontologia</p>
        <h1 className="section-title mb-4">{currentPost.title}</h1>
        

        <div className="mb-8 rounded-xl border border-border bg-card p-4">
          <p className="text-sm font-semibold text-foreground mb-3">Compartilhar este conteúdo</p>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={shareLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
            >
              <FaWhatsapp className="h-4 w-4" /> WhatsApp
            </a>
            <a
              href={shareLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1877f2] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
            >
              <FaFacebookF className="h-4 w-4" /> Facebook
            </a>
            <a
              href={shareLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0a66c2] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
            >
              <FaLinkedinIn className="h-4 w-4" /> LinkedIn
            </a>
            <a
              href={shareLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
            >
              <FaTwitter className="h-4 w-4" /> X
            </a>
          </div>
        </div>

        <div className="space-y-5 mb-10">
          {currentPost.intro.map((paragraph) => (
            <p key={paragraph} className="text-foreground/90 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="space-y-8">
          {currentPost.sections.map((section) => (
            <section key={section.title} className="bg-card border border-border rounded-2xl p-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">{section.title}</h2>
              <div className="space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-foreground/90 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-5 space-y-2 list-disc pl-5 text-muted-foreground">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-10 bg-gradient-to-r from-primary via-[#0f4c95] to-[#1b74d8] rounded-2xl p-6 text-white">
          <h3 className="text-xl font-bold mb-2">Quer uma avaliação personalizada?</h3>
          <p className="text-white/90 mb-5">
            Cada caso tem necessidades diferentes. Fale com nossa equipe e receba um plano de tratamento
            alinhado aos seus objetivos.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-white text-primary px-5 py-3 font-semibold hover:bg-white/90 transition-colors"
            >
              Agendar avaliação no WhatsApp
            </a>
            <a
              href="tel:+556133568379"
              className="inline-flex items-center justify-center rounded-xl border border-white/50 px-5 py-3 font-semibold hover:bg-white/10 transition-colors"
            >
              Ligar agora
            </a>
          </div>
        </div>

        <div className="mt-8">
          <Link href="/blog">
            <a className="text-accent font-semibold hover:opacity-80 transition-opacity">Voltar para todos os temas</a>
          </Link>
        </div>
      </article>
    );
  };

  const renderNotFound = () => (
    <section className="max-w-3xl mx-auto text-center">
      <h1 className="section-title">Tema de blog não encontrado</h1>
      <p className="section-subtitle">O link acessado não corresponde a nenhum conteúdo cadastrado no blog.</p>
      <Link href="/blog">
        <a className="btn-primary inline-block">Ver todos os temas</a>
      </Link>
    </section>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-16 bg-white">
        <div className="container">
          {!slug && renderBlogList()}
          {slug && currentPost && renderBlogPost()}
          {slug && !currentPost && renderNotFound()}
        </div>
      </main>
      <Footer />
    </div>
  );
}
