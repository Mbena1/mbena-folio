import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { Reveal } from '@/lib/motion';
import { projects } from '@/data/content';

export default function Projects() {
  return (
    <section id="projets" className="section-pad border-t border-white/[0.06]">
      <div className="container-px">
        <Reveal className="mb-16 max-w-2xl">
          <span className="eyebrow mb-5 block">Projets</span>
          <h2 className="heading-lg">Projets à la une</h2>
        </Reveal>

        <div className="flex flex-col gap-8">
          {projects.map((project, i) => (
            <motion.a
              key={project.name}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.6,
                delay: i * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileTap={{ scale: 0.98 }}
              className="group relative z-10 grid cursor-pointer touch-manipulation overflow-hidden rounded-2xl border border-white/[0.08] bg-surface transition-colors duration-500 hover:border-white/20 sm:grid-cols-[1.1fr_1fr]"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto">
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  draggable="false"
                  className="h-full w-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                />

                {/* Les overlays ne doivent jamais bloquer le clic */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent to-base/60 sm:to-base/40" />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base/60 via-transparent to-transparent" />
              </div>

              {/* Informations */}
              <div className="flex flex-col justify-center p-8 sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-zinc-600">
                    {project.index} / {String(projects.length).padStart(2, '0')}
                  </span>

                  <span className="grid h-8 w-8 place-items-center rounded-full border border-white/[0.1] text-zinc-500 transition-all duration-300 group-hover:border-white/30 group-hover:text-white">
                    <FiArrowUpRight size={14} />
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tighter2 text-white sm:text-3xl">
                  {project.name}
                </h3>

                <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>

                {project.liveUrl && (
                  <span className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 transition-colors duration-300 group-hover:text-white">
                    Voir le projet
                    <FiArrowUpRight size={14} />
                  </span>
                )}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}