import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { Reveal } from '@/lib/motion';
import { projects } from '@/data/content';

export default function Projects() {
  return (
    <section
      id="projets"
      className="section-pad border-t border-white/[0.06]"
      style={{ scrollMarginTop: '80px' }}
    >
      <div className="container-px">
        <Reveal className="mb-16 max-w-2xl">
          <span className="eyebrow mb-5 block">Projets</span>

          <h2 className="heading-lg">
            Projets à la une
          </h2>
        </Reveal>

        <div className="flex flex-col gap-8">
          {projects.map((project, i) => {
            const hasValidUrl =
              typeof project.liveUrl === 'string' &&
              project.liveUrl.trim() !== '' &&
              project.liveUrl !== '#';

            return (
              <motion.a
                key={`${project.name}-${i}`}
                href={hasValidUrl ? project.liveUrl : undefined}
                target={hasValidUrl ? '_blank' : undefined}
                rel={hasValidUrl ? 'noopener noreferrer' : undefined}
                aria-label={
                  hasValidUrl
                    ? `Voir le projet ${project.name}`
                    : `${project.name} - projet indisponible`
                }
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  margin: '-60px',
                }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileTap={
                  hasValidUrl
                    ? { scale: 0.985 }
                    : undefined
                }
                className={`group relative z-10 grid touch-manipulation overflow-hidden rounded-2xl border border-white/[0.08] bg-surface transition-all duration-500 sm:grid-cols-[1.1fr_1fr] ${
                  hasValidUrl
                    ? 'cursor-pointer hover:border-white/20 active:scale-[0.99]'
                    : 'cursor-default'
                }`}
              >
                {/* IMAGE */}
                <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto">
                  <img
                    src={project.image}
                    alt={project.name}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    draggable="false"
                    className={`h-full w-full object-cover transition-transform duration-700 ${
                      hasValidUrl
                        ? 'grayscale group-hover:scale-105'
                        : 'grayscale'
                    }`}
                  />

                  {/* Overlay droit */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent to-base/60 sm:to-base/40" />

                  {/* Overlay inférieur */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base/60 via-transparent to-transparent" />
                </div>

                {/* CONTENU */}
                <div className="flex flex-col justify-center p-8 sm:p-10">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-zinc-600">
                      {project.index ||
                        String(i + 1).padStart(2, '0')}{' '}
                      /{' '}
                      {String(projects.length).padStart(2, '0')}
                    </span>

                    {hasValidUrl && (
                      <span
                        className="grid h-9 w-9 place-items-center rounded-full border border-white/[0.1] text-zinc-500 transition-all duration-300 group-hover:border-white/30 group-hover:text-white"
                        aria-hidden="true"
                      >
                        <FiArrowUpRight size={15} />
                      </span>
                    )}
                  </div>

                  {/* NOM */}
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tighter2 text-white sm:text-3xl">
                    {project.name}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>

                  {/* TECHNOLOGIES */}
                  {Array.isArray(project.tech) &&
                    project.tech.length > 0 && (
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {project.tech.map((technology) => (
                          <li
                            key={`${project.name}-${technology}`}
                            className="tag"
                          >
                            {technology}
                          </li>
                        ))}
                      </ul>
                    )}

                  {/* BOUTON */}
                  {hasValidUrl && (
                    <span className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 transition-colors duration-300 group-hover:text-white">
                      Voir le projet

                      <FiArrowUpRight
                        size={14}
                        aria-hidden="true"
                      />
                    </span>
                  )}
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

