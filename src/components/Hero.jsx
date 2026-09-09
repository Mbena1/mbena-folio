import { motion } from 'framer-motion';
import {
  FiArrowRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
} from 'react-icons/fi';

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Hero() {
  const handleProjectsClick = (event) => {
    event.preventDefault();

    const projectsSection = document.getElementById('projets');

    if (!projectsSection) {
      console.warn('La section #projets est introuvable.');
      return;
    }

    const navbarHeight = 64;

    const position =
      projectsSection.getBoundingClientRect().top +
      window.scrollY -
      navbarHeight;

    window.scrollTo({
      top: Math.max(0, position),
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="accueil"
      className="relative min-h-screen overflow-hidden"
      style={{ scrollMarginTop: '80px' }}
    >
      <div className="container-px flex min-h-screen items-center pb-16 pt-24">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          {/* LEFT — TEXT */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.p
              variants={item}
              className="eyebrow mb-6"
            >
              Développeur Full Stack — Bénin
            </motion.p>

            <motion.h1
              variants={item}
              className="heading-xl mb-5"
            >
              MOUHAMADOU
            </motion.h1>

            <motion.p
              variants={item}
              className="mb-6 text-lg font-medium text-white sm:text-xl"
            >
              Développeur Web Full Stack
            </motion.p>

            <motion.p
              variants={item}
              className="mb-10 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base"
            >
              Je développe des applications web modernes,
              rapides et évolutives avec une attention
              particulière portée à l'expérience utilisateur,
              aux performances et à la qualité du code.
            </motion.p>

            {/* BUTTONS */}
            <motion.div
              variants={item}
              className="relative z-20 flex flex-wrap items-center gap-3"
            >
              {/* VOIR MES PROJETS */}
              <a
                href="#projets"
                onClick={handleProjectsClick}
                className="btn-white cursor-pointer touch-manipulation"
              >
                Voir mes projets
                <FiArrowRight
                  size={15}
                  aria-hidden="true"
                />
              </a>

              {/* TÉLÉCHARGER LE CV */}
              <a
                href="/cv/CV_MOUHAMADOU_MBENA_MANAL_TemplateS(1).pdf"
                download="CV_MOUHAMADOU_MBENA_MANAL.pdf"
                type="application/pdf"
                className="btn-outline cursor-pointer touch-manipulation"
                aria-label="Télécharger mon CV au format PDF"
              >
                <FiDownload
                  size={15}
                  aria-hidden="true"
                />
                Télécharger mon CV
              </a>
            </motion.div>

            {/* SOCIAL LINKS */}
            <motion.div
              variants={item}
              className="relative z-20 mt-10 flex items-center gap-6 border-t border-white/[0.06] pt-6"
            >
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex cursor-pointer touch-manipulation items-center gap-2 text-xs text-zinc-500 transition-colors hover:text-white"
                aria-label="GitHub"
              >
                <FiGithub
                  size={14}
                  aria-hidden="true"
                />
                Github
              </a>

              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex cursor-pointer touch-manipulation items-center gap-2 text-xs text-zinc-500 transition-colors hover:text-white"
                aria-label="LinkedIn"
              >
                <FiLinkedin
                  size={14}
                  aria-hidden="true"
                />
                LinkedIn
              </a>

              <a
                href="mailto:contact@mbena.dev"
                className="flex cursor-pointer touch-manipulation items-center gap-2 text-xs text-zinc-500 transition-colors hover:text-white"
                aria-label="Envoyer un email"
              >
                <FiMail
                  size={14}
                  aria-hidden="true"
                />
                Email
              </a>
            </motion.div>
          </motion.div>

          {/* RIGHT — PHOTO */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.3,
            }}
            className="relative z-10 mx-auto w-full max-w-[350px]"
          >
            <div className="relative aspect-square">
              {/* BLUE GLOW */}
              <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[32px] bg-accent/10 blur-3xl" />

              {/* FRAME */}
              <div className="relative h-full w-full overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#111]">
                <img
                  src="/profile.png"
                  alt="MOUHAMADOU — Développeur Web Full Stack"
                  loading="eager"
                  draggable="false"
                  className="h-full w-full object-cover grayscale brightness-90 contrast-125"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
