import { motion } from 'framer-motion';
import { Reveal } from '@/lib/motion';
import { technologies } from '@/data/content';

export default function Skills() {
  return (
    <section id="technologies" className="section-pad border-t border-white/[0.06]">
      <div className="container-px">
        <Reveal className="mb-12 max-w-2xl">
          <span className="eyebrow mb-5 block">Compétences</span>
          <h2 className="heading-lg">Technologies, outils et méthode.</h2>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.04 } },
          }}
          className="flex flex-wrap gap-2.5"
        >
          {technologies.map((tech) => (
            <motion.span
              key={tech}
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="tag"
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
