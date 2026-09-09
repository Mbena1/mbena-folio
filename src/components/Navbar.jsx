import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiOutlineMenuAlt4,
  HiOutlineX,
} from 'react-icons/hi';
import { navLinks } from '@/data/content';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  /* ---------------------------------------------
     Détection du scroll
  --------------------------------------------- */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  /* ---------------------------------------------
     Bloquer le scroll derrière le menu mobile
  --------------------------------------------- */
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  /* ---------------------------------------------
     Fermer avec la touche Escape
  --------------------------------------------- */
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  /* ---------------------------------------------
     Fermer le menu lorsqu'on repasse sur desktop
  --------------------------------------------- */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  /* ---------------------------------------------
     Navigation vers une section
  --------------------------------------------- */
  const handleNavClick = (href) => {
    if (!href || !href.startsWith('#')) {
      setOpen(false);
      return;
    }

    const id = href.slice(1);

    // Fermer le menu AVANT le scroll
    setOpen(false);

    // Chercher directement l'élément par son ID
    const element = document.getElementById(id);

    if (!element) {
      console.warn(
        `Section introuvable pour le lien : ${href}`
      );
      return;
    }

    /*
     * On attend le prochain frame afin que la fermeture
     * du menu mobile soit prise en compte avant le scroll.
     */
    requestAnimationFrame(() => {
      const navbarHeight = 64;

      const elementTop =
        element.getBoundingClientRect().top +
        window.scrollY;

      const targetPosition = Math.max(
        0,
        elementTop - navbarHeight
      );

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    });
  };

  /* ---------------------------------------------
     Logo
  --------------------------------------------- */
  const handleLogoClick = (event) => {
    event.preventDefault();

    setOpen(false);

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <motion.header
      initial={{
        y: -20,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed inset-x-0 top-0 z-50"
    >
      {/* -----------------------------------------
          NAVBAR
      ------------------------------------------ */}
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/[0.06] bg-base/70 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav
          className="container-px flex h-16 items-center justify-between"
          aria-label="Navigation principale"
        >
          {/* LOGO */}
          <a
            href="#accueil"
            onClick={handleLogoClick}
            className="relative z-[60] text-xs font-semibold tracking-[0.2em] text-white"
          >
            MOUHAMADOU
          </a>

          {/* ---------------------------------------
              MENU DESKTOP
          ---------------------------------------- */}
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(event) => {
                    if (link.href.startsWith('#')) {
                      event.preventDefault();
                      handleNavClick(link.href);
                    }
                  }}
                  className="nav-link"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* ---------------------------------------
              BOUTON MENU MOBILE
          ---------------------------------------- */}
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="relative z-[60] flex h-11 w-11 touch-manipulation items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-white/5 hover:text-white active:bg-white/10 md:hidden"
            aria-label={
              open
                ? 'Fermer le menu'
                : 'Ouvrir le menu'
            }
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? (
              <HiOutlineX
                size={24}
                aria-hidden="true"
              />
            ) : (
              <HiOutlineMenuAlt4
                size={24}
                aria-hidden="true"
              />
            )}
          </button>
        </nav>
      </div>

      {/* -------------------------------------------
          MENU MOBILE
      -------------------------------------------- */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{
              opacity: 0,
              y: -8,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -8,
            }}
            transition={{
              duration: 0.2,
              ease: 'easeOut',
            }}
            className="absolute left-0 right-0 top-full z-50 border-b border-white/[0.06] bg-base/95 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <nav
              aria-label="Navigation mobile"
              className="container-px"
            >
              <ul className="flex flex-col gap-1 py-4">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(event) => {
                        event.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className="flex min-h-[52px] w-full touch-manipulation items-center rounded-lg px-4 py-3 text-base text-zinc-300 transition-colors hover:bg-white/5 hover:text-white active:bg-white/10 active:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
