import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { FiChevronDown, FiChevronUp, FiCheckCircle, FiBookOpen, FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import useProgressStore from '../store/useProgressStore';
import useDataLoader from '../hooks/useDataLoader';
import { getTrack, getTracks, findModuleContext } from '../services/dataService';
import ThemeToggle from '../components/ThemeToggle';

const TAHUN_INI = new Date().getFullYear();

const SilabusPage = () => {
  const { track: slugTrack } = useParams();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3; // Menampilkan 3 kelompok pertemuan per halaman

  // State untuk melacak pertemuan mana saja yang sedang terbuka dropdown-nya
  const [openSections, setOpenSections] = useState({});

  const completedModules = useProgressStore((state) => state.completedModules);

  const { data: kurikulum, loading, error } = useDataLoader('kurikulum');
  const track = getTrack(kurikulum, slugTrack);
  const silabus = track?.pertemuan ?? [];
  const belumDimuat = loading || !kurikulum;
  const trackTidakDikenal = !belumDimuat && !track;

  // Kompatibilitas tautan lama /materi/:id -> /materi/<track>/<id>.
  // Rute /materi/:track menangkap "8" sebagai slug, jadi dialihkan di sini.
  const idLama = /^\d+$/.test(slugTrack ?? '') ? Number(slugTrack) : null;
  const konteksLama = idLama !== null ? findModuleContext(kurikulum, idLama) : null;

  // Pertemuan pertama otomatis terbuka (bisa ditimpa oleh toggle pengguna)
  const pertemuanAwal = silabus[0]?.pertemuan;

  // Fungsi toggle buka-tutup accordion
  const toggleSection = (pertemuanId) => {
    setOpenSections((prev) => ({
      ...prev,
      [pertemuanId]: !(prev[pertemuanId] ?? pertemuanId === pertemuanAwal),
    }));
  };

  // Logika Pagination berdasarkan kelompok Pertemuan
  const totalPages = Math.ceil(silabus.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentPertemuan = silabus.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (belumDimuat) {
    return (
      <div className="min-h-screen bg-[var(--lms-bg)] flex items-center justify-center">
        <div className="animate-pulse text-[var(--lms-accent-text)] font-bold">
          Memuat Peta Belajar...
        </div>
      </div>
    );
  }

  if (error || trackTidakDikenal) {
    // Tautan lama /materi/8 -> arahkan ke jalur yang benar.
    if (!error && idLama !== null) {
      return <Navigate to={konteksLama ? `/materi/${konteksLama.track.slug}/${idLama}` : '/materi'} replace />;
    }

    return (
      <div className="min-h-screen bg-[var(--lms-bg)] flex flex-col p-6">
        <div className="mx-auto w-full max-w-md flex justify-end">
          <ThemeToggle />
        </div>
        <div className="flex-grow flex items-center justify-center">
          <div className="max-w-md text-center bg-[var(--lms-surface)] p-10 rounded-3xl border border-[var(--lms-border)]">
            <h1 className="text-2xl font-black text-red-400 mb-3">
              {error ? 'Gagal Memuat Silabus' : 'Jalur Tidak Dikenal'}
            </h1>
            <p className="text-[var(--lms-text-muted)] text-sm mb-6">
              {error ? error.message : `Tidak ada jalur dengan nama "${slugTrack}".`}
            </p>
            <Link
              to="/materi"
              className="inline-block w-full py-3 bg-[var(--lms-accent-bg)] text-black font-black rounded-xl"
            >
              Pilih Jalur Kelaz
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--lms-bg)] text-[var(--lms-text)] font-sans flex flex-col justify-between">
      <header className="w-full px-6 py-5 max-w-7xl mx-auto flex items-center justify-between">
        <Link
          to="/materi"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--lms-text-body)] hover:text-[var(--lms-accent-text)] transition-colors py-1.5 px-1 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lms-accent-text)]"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Pilih Jalur Kelaz</span>
        </Link>
        <ThemeToggle />
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-4 pb-16 flex flex-col items-center">
        {/* Header Jalur */}
        <section className="text-center max-w-2xl mx-auto mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gradient-software">
            {track.nama}
          </h1>
          <p className="mt-3.5 text-sm md:text-base text-[var(--lms-text-muted)] font-normal leading-relaxed">
            {track.tagline}
          </p>
        </section>

        {/* Tab Switcher Antar Jalur Belajar */}
        <nav
          aria-label="Quest Types"
          className="flex items-center justify-center gap-2 sm:gap-3 mb-10 w-full flex-wrap"
        >
          {getTracks(kurikulum)
            .filter((t) => t.slug !== 'side-quest')
            .map((t) => {
              const isActive = t.slug === slugTrack;
              return (
                <Link
                  key={t.slug}
                  to={`/materi/${t.slug}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-full px-5 py-2 text-sm transition-all transform ${
                    isActive
                      ? 'btn-gradient-software font-extrabold hover:scale-[1.02] active:scale-[0.98]'
                      : 'font-medium bg-[var(--lms-surface)] text-[var(--lms-text-muted)] border border-[var(--lms-border)] hover:text-[var(--lms-text)] hover:border-[var(--lms-accent-text)]/40'
                  }`}
                >
                  {t.nama}
                </Link>
              );
            })}
        </nav>

        {silabus.length === 0 && (
          <div className="max-w-md mx-auto text-center bg-[var(--lms-surface)] p-10 rounded-3xl border border-[var(--lms-border)]">
            <h2 className="text-xl font-black text-[var(--lms-accent-2-text)] mb-3">
              Belum Ada Materi
            </h2>
            <p className="text-[var(--lms-text-muted)] text-sm">
              Jalur ini sedang disiapkan. Pantau terus, ya!
            </p>
          </div>
        )}

        {/* List Kelompok Pertemuan */}
        <section className="w-full space-y-4 max-w-[800px] min-h-[400px]">
          {currentPertemuan.map((group) => {
            const isExpanded = openSections[group.pertemuan] ?? group.pertemuan === pertemuanAwal;

            // Hitung total modul yang selesai di dalam pertemuan ini
            const completedCount = group.modules.filter((m) => completedModules.includes(m.id)).length;
            const isAllGroupCompleted = completedCount === group.modules.length;

            return (
              <article
                key={group.pertemuan}
                className="bg-[var(--lms-surface)] border border-[var(--lms-border)] rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleSection(group.pertemuan)}
                  aria-expanded={isExpanded}
                  className="w-full text-left flex justify-between items-start cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lms-accent-text)]"
                >
                  <div className="pr-3">
                    <div className="flex items-center gap-3">
                      <h2 className="text-lg md:text-xl font-bold text-[var(--lms-text)] tracking-wide">
                        {group.title}
                      </h2>
                      {isAllGroupCompleted && (
                        <FiCheckCircle className="text-[var(--lms-accent-text)] flex-shrink-0" size={20} />
                      )}
                    </div>
                    <p
                      className={`text-xs md:text-sm text-[var(--lms-text-muted)] mt-1 leading-normal ${
                        isExpanded ? '' : 'line-clamp-1'
                      }`}
                    >
                      {group.description}
                    </p>
                    {isExpanded && (
                      <div className="flex items-center gap-2 mt-3.5">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--lms-accent-2-text)] animate-pulse"></span>
                        <span className="text-xs font-bold text-[var(--lms-accent-2-text)] tracking-wider uppercase">
                          Progres: {completedCount} dari {group.modules.length} Modul Selesai
                        </span>
                      </div>
                    )}
                  </div>

                  <span className="w-8 h-8 rounded-full bg-[var(--lms-surface-3)] border border-[var(--lms-border)] flex-shrink-0 flex items-center justify-center text-[var(--lms-text-muted)]">
                    {isExpanded ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
                  </span>
                </button>

                {/* Isi dropdown (daftar modul) */}
                {isExpanded && (
                  <div className="mt-5 space-y-3">
                    {group.modules.map((materi) => {
                      const isCompleted = completedModules.includes(materi.id);

                      return (
                        <div
                          key={materi.id}
                          className="bg-[var(--lms-surface-2)] border border-[var(--lms-border)] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[var(--lms-border-strong)] transition-all"
                        >
                          <div className="flex items-center gap-3.5 min-w-0 flex-1">
                            <div className="w-8 h-8 rounded-lg bg-[var(--lms-surface-3)] border border-[var(--lms-border)] flex items-center justify-center text-[var(--lms-text-muted)] flex-shrink-0">
                              <FiBookOpen size={16} className={isCompleted ? 'text-[var(--lms-accent-text)]' : ''} />
                            </div>
                            <span
                              className={`text-[15px] font-semibold tracking-normal min-w-0 ${
                                isCompleted ? 'text-[var(--lms-text-muted)]' : 'text-[var(--lms-text)]'
                              }`}
                            >
                              {materi.title}
                            </span>
                          </div>

                          <Link
                            to={`/materi/${track.slug}/${materi.id}`}
                            className={`w-full sm:w-auto flex-shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 font-bold text-sm transition-all duration-200 ${
                              isCompleted
                                ? 'bg-[var(--lms-surface-3)] text-[var(--lms-text-muted)] border border-[var(--lms-border-strong)] hover:text-[var(--lms-text)]'
                                : 'btn-gradient-software'
                            }`}
                          >
                            <span>{isCompleted ? 'Baca Ulang' : 'Mulai Belajar'}</span>
                            {!isCompleted && <FiArrowRight size={14} />}
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                )}
              </article>
            );
          })}
        </section>

        {/* Pagination Kontrol */}
        {totalPages > 1 && (
          <div className="mt-12 pt-8 border-t border-[var(--lms-border)] flex flex-col sm:flex-row justify-between items-center gap-4 w-full max-w-[800px]">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-5 py-2.5 bg-[var(--lms-surface)] text-[var(--lms-text)] rounded-full font-bold text-sm border border-[var(--lms-border-strong)] hover:border-[var(--lms-accent-text)]/40 disabled:opacity-40 disabled:cursor-not-allowed w-full sm:w-auto transition-all"
            >
              ← Sebelumnya
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  onClick={() => paginate(i + 1)}
                  className={`w-9 h-9 rounded-full font-bold text-sm transition-all ${
                    currentPage === i + 1
                      ? 'bg-gradient-to-r from-[var(--color-software-bright)] to-[var(--color-software-tosca)] text-black'
                      : 'bg-[var(--lms-surface)] text-[var(--lms-text-muted)] border border-[var(--lms-border-strong)] hover:text-[var(--lms-text)]'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-5 py-2.5 bg-[var(--lms-surface)] text-[var(--lms-text)] rounded-full font-bold text-sm border border-[var(--lms-border-strong)] hover:border-[var(--lms-accent-text)]/40 disabled:opacity-40 disabled:cursor-not-allowed w-full sm:w-auto transition-all"
            >
              Selanjutnya →
            </button>
          </div>
        )}
      </main>

      <footer className="w-full text-center py-10 border-t border-[var(--lms-border)]">
        <p className="text-xs text-[var(--lms-text-muted)] font-medium tracking-wider">
          © {TAHUN_INI} OXIGEN DIVISI SOFTWARE. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default SilabusPage;
