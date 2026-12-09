import { FiMoon, FiSun } from 'react-icons/fi';
import useThemeStore, { TEMA } from '../store/useThemeStore';

// Tombol ganti tema. Bentuk dan ukurannya seragam di semua halaman (44x44px).
const ThemeToggle = ({ className = '' }) => {
  const tema = useThemeStore((state) => state.tema);
  const toggleTema = useThemeStore((state) => state.toggleTema);

  const gelap = tema === TEMA.GELAP;
  const label = gelap ? 'Aktifkan mode terang' : 'Aktifkan mode gelap';

  const gaya =
    'h-11 w-11 rounded-full border border-[var(--lms-border)] bg-[var(--lms-surface)] text-[var(--lms-text-body)] shadow-md transition-all hover:border-[var(--lms-border-strong)] hover:bg-[var(--lms-surface-3)] hover:text-[var(--lms-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lms-accent-text)]';

  return (
    <button
      type="button"
      onClick={toggleTema}
      title={label}
      aria-label={label}
      aria-pressed={gelap}
      className={`flex items-center justify-center ${gaya} ${className}`}
    >
      {gelap ? <FiSun size={20} /> : <FiMoon size={20} />}
    </button>
  );
};

export default ThemeToggle;
