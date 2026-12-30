import { useTranslation } from 'react-i18next';
import type { CSSProperties } from 'react';
import ProfileImage from '../../assets/my-image.jpeg';
import FadeImage from '../fade-image';

const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <section id="home" className="page-shell pb-16 pt-24 md:pb-24">
      <div className="grid items-center gap-16 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p
            className="hero-enter eyebrow mb-6 flex items-center gap-3"
            style={{ '--enter-delay': '0ms' } as CSSProperties}
          >
            <span className="h-2 w-2 rounded-full bg-sith-red" />
            {t('hero.role')}
          </p>
          <h1
            className="hero-enter hero-title max-w-[680px] text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl"
            style={{ '--enter-delay': '80ms' } as CSSProperties}
          >
            {t('hero.name')}
          </h1>
          <p
            className="hero-enter mt-6 max-w-[680px] text-lg text-muted"
            style={{ '--enter-delay': '160ms' } as CSSProperties}
          >
            {t('hero.summary')}
          </p>
          <div
            className="hero-enter mt-8 flex flex-wrap items-center gap-x-8 gap-y-4"
            style={{ '--enter-delay': '240ms' } as CSSProperties}
          >
            <a className="button-primary group" href="#projects">
              {t('hero.button')}{' '}
              <span aria-hidden="true" className="arrow-slide">
                ↗
              </span>
            </a>
            <a className="text-link group" href="#contact">
              {t('hero.contactButton')}{' '}
              <span aria-hidden="true" className="arrow-slide">
                ↗
              </span>
            </a>
          </div>
          <dl
            className="hero-enter mt-12 grid max-w-[680px] gap-4 text-sm sm:grid-cols-2"
            style={{ '--enter-delay': '320ms' } as CSSProperties}
          >
            <div>
              <dt className="text-xs text-muted">{t('hero.availability')}</dt>
              <dd className="mt-1 font-medium">{t('hero.production')}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">{t('hero.workModel')}</dt>
              <dd className="mt-1 font-medium">{t('hero.remote')}</dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div
            className="hero-enter panel relative overflow-hidden p-6 md:p-8"
            style={{ '--enter-delay': '200ms' } as CSSProperties}
          >
            <div className="mb-8 flex items-center justify-between">
              <span className="eyebrow">{t('hero.cardLabel')}</span>
            </div>
            <div className="relative mx-auto aspect-square w-full max-w-64">
              <div className="portrait-orbit" aria-hidden="true" />
              <FadeImage
                src={ProfileImage}
                alt={t('hero.name')}
                width={256}
                height={256}
                fetchPriority="high"
                className="h-full w-full rounded-full object-cover p-4"
              />
            </div>
            <div className="mt-8 text-center">
              <p className="text-2xl font-semibold tracking-tight">
                {t('hero.name')}
              </p>
              <p className="mt-2 text-sm text-muted">{t('hero.role')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
