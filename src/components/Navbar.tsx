import { motion, useScroll, useSpring } from 'motion/react';
import { Lock, Search } from 'lucide-react';
import * as s from './Navbar.css';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenCurator: () => void;
}

const NAV_ITEMS = [
  { href: '#projetos', label: 'Projetos' },
  { href: '#mini-codigos', label: 'Mini-Códigos' },
  { href: '#faculdade', label: 'Faculdade' },
  { href: '#jornada', label: 'Jornada' },
];

export function Navbar({ searchQuery, onSearchChange, onOpenCurator }: NavbarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className={s.header}>
      <nav className={s.navInner} aria-label="Navegação principal">
        <a href="#topo" className={s.brand}>
          <span className={s.brandDot} aria-hidden="true" />
          <span>neveesgui</span>
        </a>

        <div className={s.links}>
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className={s.navLink}>
              {item.label}
            </a>
          ))}
        </div>

        <div className={s.rightGroup}>
          <div className={s.searchWrap}>
            <Search size={13} className={s.searchIcon} aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Filtrar arquivo..."
              aria-label="Filtrar projetos, mini-códigos e itens da faculdade"
              className={s.searchInput}
            />
          </div>

          <button
            type="button"
            onClick={onOpenCurator}
            className={s.curatorBtn}
            aria-label="Abrir painel do curador"
          >
            <Lock size={13} aria-hidden="true" />
            <span>Curador</span>
          </button>
        </div>
      </nav>

      <div className={s.progressTrack} aria-hidden="true">
        <motion.div className={s.progressBar} style={{ scaleX }} />
      </div>
    </header>
  );
}
