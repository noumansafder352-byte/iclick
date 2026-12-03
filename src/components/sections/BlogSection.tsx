import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ARTICLES, type Article } from "@/lib/blog";
import { BUSINESS } from "@/lib/constants";

export function BlogSection() {
  const [featured, ...rest] = ARTICLES;

  return (
    <section id="blog" aria-labelledby="blog-title" className="bg-white py-24 sm:py-28 lg:py-32">
      <Container>
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="blog-title"
            eyebrow="Our blogs"
            title="Helpful Guides"
            accent="From Our Pharmacy Team."
            className="lg:col-span-7"
          />
          <p className="max-w-[30rem] text-pretty text-[1.0625rem] leading-[1.75] text-muted lg:col-span-4 lg:col-start-9">
            Practical advice on prescriptions, everyday health and caring for the people you love.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-x-12">
          <Reveal className="lg:col-span-7">
            <FeaturedArticle article={featured} />
          </Reveal>

          <Stagger as="ul" className="flex flex-col lg:col-span-5">
            {rest.map((article) => (
              <StaggerItem
                as="li"
                key={article.title}
                className="border-b border-line first:border-t lg:flex lg:flex-1 lg:first:border-t-0 lg:last:border-b-0"
              >
                <ArticleRow article={article} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Reveal className="mt-14 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-16">
          <p className="text-[0.9375rem] text-muted">
            This is general information. For advice about your own health, speak to our pharmacy team.
          </p>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 self-start text-[0.9375rem] font-semibold text-green-800 underline-offset-4 hover:underline sm:self-auto"
          >
            <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            Call {BUSINESS.phoneDisplay}
          </a>
        </Reveal>
      </Container>
    </section>
  );
}

function FeaturedArticle({ article }: { article: Article }) {
  return (
    <article>
      <div className="relative">
        {/* Gold arc tracing the curved corner, as on the other photographs. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-3 -top-3 h-full w-full rounded-tl-[46%_30%] border-l-[1.5px] border-t-[1.5px] border-gold [mask-image:linear-gradient(135deg,#000_20%,transparent_55%)]"
        />
        <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] rounded-tl-[46%_30%] bg-green-100">
          <Image src={article.image} alt={article.imageAlt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
          <span className="absolute bottom-5 left-5 rounded-full bg-white/95 px-4 py-1.5 text-[0.75rem] font-semibold text-green-900 shadow-sm">
            Featured guide
          </span>
        </div>
      </div>
      <p className="mt-8 text-[0.8125rem] font-semibold text-gold-ink">{article.category}</p>
      <h3 className="mt-3 text-balance font-serif text-[1.65rem] font-bold leading-[1.22] text-green-900 sm:text-[2rem]">
        {article.title}
      </h3>
      <p className="mt-4 max-w-[38rem] text-pretty text-[1rem] leading-[1.75] text-muted">{article.excerpt}</p>
      <ReadMore title={article.title} className="mt-6" />
    </article>
  );
}

function ArticleRow({ article }: { article: Article }) {
  return (
    <article className="flex gap-5 py-7 sm:gap-6 lg:w-full lg:items-center">
      <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-[18px] bg-green-100 sm:h-32 sm:w-32 xl:h-36 xl:w-36">
        <Image src={article.image} alt={article.imageAlt} fill sizes="9rem" className="object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[0.8125rem] font-semibold text-gold-ink">{article.category}</p>
        <h3 className="mt-2 text-balance font-serif text-[1.15rem] font-bold leading-[1.3] text-green-900 sm:text-[1.25rem]">
          {article.title}
        </h3>
        <p className="mt-2 text-pretty text-[0.9375rem] leading-[1.65] text-muted">{article.excerpt}</p>
        <ReadMore title={article.title} className="mt-3" />
      </div>
    </article>
  );
}

/* Placeholder "Read more": a button styled as a link, with no destination yet. */
function ReadMore({ title, className = "" }: { title: string; className?: string }) {
  return (
    <button
      type="button"
      aria-label={`Read more: ${title}`}
      className={`group inline-flex cursor-pointer items-center gap-2 text-[0.9375rem] font-semibold text-green-800 transition-colors hover:text-green-900 ${className}`}
    >
      Read more
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
    </button>
  );
}
