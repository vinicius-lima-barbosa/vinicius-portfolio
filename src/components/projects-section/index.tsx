import { useTranslation } from 'react-i18next';
import ReclamaPatosLogo from '../../assets/projects/reclama-patos.png';
import SertaoAtendeLogo from '../../assets/projects/sertao-atende.png';

const PROJECTS = [
  {
    id: 'reclamaPatos',
    year: '2026',
    logo: ReclamaPatosLogo,
    url: 'https://reclama-patos.vercel.app',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Prisma',
      'PostgreSQL',
      'Tailwind CSS',
      'Playwright'
    ]
  },
  {
    id: 'sertaoAtende',
    year: '2026',
    logo: SertaoAtendeLogo,
    url: 'https://sertao-atende.vercel.app',
    stack: [
      'Next.js',
      'NestJS',
      'TypeScript',
      'Prisma',
      'PostgreSQL',
      'n8n',
      'Evolution API',
      'Docker'
    ]
  }
];

const ProjectsSection = () => {
  const { t } = useTranslation();

  return (
    <section id="projects" className="section-space border-t border-line">
      <div className="page-shell">
        <div className="mb-12 grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow mb-4">01 / {t('projects.label')}</p>
            <h2 className="section-title">{t('projects.title')}</h2>
          </div>
          <p className="max-w-lg text-base text-muted">
            {t('projects.description')}
          </p>
        </div>
        <div className="space-y-6">
          {PROJECTS.map((project) => (
            <article key={project.id} className="panel p-6 md:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-2">
                  <img
                    src={project.logo}
                    alt=""
                    aria-hidden="true"
                    width={40}
                    height={40}
                    loading="lazy"
                    className="max-h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">
                    {t(`projects.${project.id}.title`)}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {t(`projects.${project.id}.type`)} · {project.year}
                  </p>
                </div>
              </div>
              <p className="mt-6 max-w-3xl text-base text-muted">
                {t(`projects.${project.id}.context`)}
              </p>
              <ul
                className="mt-6 flex flex-wrap gap-2"
                aria-label={t('projects.stack')}
              >
                {project.stack.map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div>
                  <p className="eyebrow mb-3">{t('projects.contribution')}</p>
                  <p className="text-base text-muted">
                    {t(`projects.${project.id}.contribution`)}
                  </p>
                </div>
                <div className="rounded-lg bg-background p-6">
                  <p className="eyebrow mb-3">{t('projects.result')}</p>
                  <p className="text-base font-medium">
                    {t(`projects.${project.id}.result`)}
                  </p>
                </div>
              </div>
              <a
                className="text-link mt-8"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('projects.visitSite')} <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
