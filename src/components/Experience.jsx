import { motion } from 'framer-motion';
import { Reveal } from '@/lib/motion';
import { experiences } from '@/data/content';

export default function Experience() {
  return (
    <section id="experience" className="section-pad border-t border-white/[0.06]">
      <div className="container-px">
        <Reveal className="mb-16 max-w-2xl">
          <span className="eyebrow mb-5 block">Expérience</span>
          <h2 className="heading-lg">Mon parcours.</h2>
        </Reveal>

        <div className="relative">
          <div className="absolute left-0 top-1 bottom-1 w-px bg-white/[0.08]" />

          <ul className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.li
                key={exp.role}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-8 sm:pl-12"
              >
                <span className="absolute left-0 top-1.5 h-2 w-2 -translate-x-[3px] rounded-full bg-white ring-4 ring-base" />

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-base font-semibold text-white">
                    {exp.role}
                  </h3>
                  <span className="font-mono text-xs text-zinc-600">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-1 text-xs text-zinc-500">{exp.place}</p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
                  {exp.description}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
