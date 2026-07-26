import { motion } from 'framer-motion';
import { Reveal } from '@/lib/motion';
import { stats } from '@/data/content';

export default function About() {
  return (
    <section id="about" className="section-pad border-t border-white/[0.06]">
      <div className="container-px">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Reveal>
              <span className="eyebrow mb-5 block">À propos</span>
              <h2 className="heading-lg">Passionné par le code propre.</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-zinc-400">
                Je suis un jeune développeur web passionné par la création
                d'applications modernes, performantes et intuitives.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="surface-block-100 p-6"
              >
                <div className="font-display text-3xl font-bold tracking-tighter2 text-white sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-xs text-zinc-500">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
