import { Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SAMPLE_REVIEWS, VERIFIED_REVIEWS, type Review } from "@/lib/constants";

export function ReviewsSection() {
  // Real reviews replace the labelled samples as soon as any are added.
  const isSample = VERIFIED_REVIEWS.length === 0;
  const reviews = (isSample ? SAMPLE_REVIEWS : VERIFIED_REVIEWS).slice(0, 4);

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="relative bg-[#f6f6f1] pb-40 pt-24 sm:pb-44 sm:pt-28 lg:pb-52 lg:pt-32">
      <Container>
        <Reveal className="mx-auto max-w-[52rem]">
          <SectionHeading
            id="reviews-title"
            align="center"
            eyebrow="Reviews"
            title="Your Health Matters."
            accent="Your Trust Means Everything."
            description="We're proud to support individuals, families and care homes with convenient pharmacy services and professional care."
          />
        </Reveal>

        <Stagger as="ul" className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20 xl:grid-cols-4">
          {reviews.map((review, index) => (
            <StaggerItem as="li" key={`${review.author}-${index}`} className="flex">
              <ReviewCard review={review} sample={isSample} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

function ReviewCard({ review, sample }: { review: Review; sample: boolean }) {
  return (
    <figure className="relative flex w-full flex-col rounded-[22px] border border-line bg-white p-7 shadow-[0_24px_50px_-40px_rgba(4,42,32,0.4)] sm:p-8">
      <Quote className="absolute right-7 top-7 h-8 w-8 text-gold/30" strokeWidth={1.25} aria-hidden="true" />

      {sample ? (
        <span className="mb-5 self-start rounded-full border border-gold/40 bg-white px-3 py-1 text-[0.75rem] font-semibold text-gold-ink">
          Sample review
        </span>
      ) : null}

      {review.rating ? (
        <div className="flex gap-1 text-gold" role="img" aria-label={`Rated ${review.rating} out of 5`}>
          {Array.from({ length: review.rating }, (_, i) => (
            <Star key={i} className="h-4 w-4 fill-current" strokeWidth={0} aria-hidden="true" />
          ))}
        </div>
      ) : null}

      <blockquote className="mt-5 flex-1 text-pretty font-serif text-[1.0625rem] italic leading-[1.65] text-green-900">
        <p>&ldquo;{review.quote}&rdquo;</p>
      </blockquote>

      <figcaption className="mt-7 flex items-center gap-3 border-t border-line pt-5">
        <span
          aria-hidden="true"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-green-800 font-serif text-[1rem] font-bold text-white"
        >
          {review.author.charAt(0)}
        </span>
        <span className="text-[0.875rem] leading-tight">
          <span className="block font-semibold text-ink">{review.author}</span>
          <span className="text-muted">via {review.source}</span>
        </span>
      </figcaption>
    </figure>
  );
}
