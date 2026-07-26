import { FiArrowUp } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="container-px py-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <a
            href="#accueil"
            className="text-xs font-semibold tracking-[0.2em] text-white"
          >
            MOUHAMADOU<span className="text-zinc-600">.dev</span>
          </a>

          <p className="text-xs text-zinc-600">
            © 2026 MOUHAMADOU
          </p>

          <a
            href="#accueil"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/[0.08] text-zinc-500 transition-colors hover:border-white/20 hover:text-white"
            aria-label="Retour en haut"
          >
            <FiArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
