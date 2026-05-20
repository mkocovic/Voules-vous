import Image from 'next/image';
import { Eyebrow } from './eyebrow';
import { GoldDivider } from './gold-divider';

interface Props {
  eyebrow?: string;
  eyebrowNumber?: string;
  title: string;
  description?: string;
  variant?: 'full' | 'compact';
  className?: string;
  /** Optional background image for an editorial hero. */
  backgroundImage?: string;
  /** Background image alt text. */
  backgroundAlt?: string;
}

export function HeroMenu({
  eyebrow,
  eyebrowNumber,
  title,
  description,
  variant = 'full',
  className = '',
  backgroundImage,
  backgroundAlt = '',
}: Props) {
  const padding = variant === 'full' ? 'py-16 md:py-24 lg:py-36' : 'py-12 md:py-16 lg:py-24';
  const titleSize = variant === 'full' ? 'text-5xl sm:text-6xl md:text-7xl lg:text-8xl' : 'text-4xl sm:text-5xl md:text-6xl';

  return (
    <section className={`relative overflow-hidden ${padding} ${className}`}>
      {backgroundImage && (
        <div aria-hidden className="absolute inset-0 -z-0">
          <Image
            src={backgroundImage}
            alt={backgroundAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          {/* Light vignette so the title still reads cleanly */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.25) 35%, rgba(10,10,10,0.25) 65%, rgba(10,10,10,0.7) 100%)",
            }}
          />
        </div>
      )}

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% -10%, rgba(139,0,0,0.22), transparent 50%)' }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        {eyebrow && (
          <Eyebrow
            label={eyebrow}
            number={eyebrowNumber}
            className="justify-center mb-8"
          />
        )}

        <h1 className={`font-display ${titleSize} leading-[0.95] text-cream`}>
          {title}
        </h1>

        {description && (
          <p className="mx-auto mt-8 max-w-2xl font-body text-lg leading-relaxed text-cream/85">
            {description}
          </p>
        )}

        <GoldDivider variant="ornament" className="mt-12 max-w-xs mx-auto" />
      </div>
    </section>
  );
}
