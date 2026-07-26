import { motion } from 'framer-motion';
import { FiArrowUpRight, FiMail } from 'react-icons/fi';
import { FaLinkedinIn } from 'react-icons/fa';
import { Reveal } from '@/lib/motion';
import { contactInfo } from '@/data/content';

export default function Contact() {
  return (
    <section id="contact" className="section-pad border-t border-white/[0.06]">
      <div className="container-px">
        <Reveal>
          <div className="surface-block relative overflow-hidden px-6 py-16 sm:px-12 sm:py-24">
            {/* Subtle accent glow */}
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-3xl" />

            <div className="relative mx-auto max-w-2xl text-center">
              <span className="eyebrow mb-6 block">Contact</span>
              <h2 className="heading-lg mb-6">
                Construisons quelque chose d'exceptionnel.
              </h2>
              <p className="mx-auto mb-10 max-w-lg text-sm leading-relaxed text-zinc-400">
                Je suis actuellement à la recherche d'un stage, d'opportunités
                professionnelles ou de collaborations.
              </p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center justify-center gap-3"
              >
                <a href={`mailto:${contactInfo.email}`} className="btn-white">
                  <FiMail size={15} />
                  Envoyer un Email
                </a>
                <a
                  href={contactInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  <FaLinkedinIn size={14} />
                  LinkedIn
                  <FiArrowUpRight size={14} />
                </a>
              </motion.div>

              <p className="mt-10 text-xs text-zinc-600">{contactInfo.location}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
