import { Link } from 'react-router-dom';
import { FiCompass, FiFeather, FiCpu, FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import useProgressStore from '../store/useProgressStore';
import useDataLoader from '../hooks/useDataLoader';
import { getTracks, countCompleted, countModules } from '../services/dataService';
import ThemeToggle from '../components/ThemeToggle';

// Ikon per jalur; `ikon` di kurikulum.json memilih salah satu di sini.
const IKON = {
  compass: FiCompass,
  flask: FiFeather,
  cpu: FiCpu,
};

const TAHUN_INI = new Date().getFullYear();

const TrackPickerPage = () => {
  const { data: kurikulum, loading, error } = useDataLoader('kurikulum');
  const completedModules = useProgressStore((state) => state.completedModules);

  const tracks = getTracks(kurikulum);
  const daftar = tracks.map((track) => {
    const total = countModules(track);
    return { track, total, selesai: countCompleted(track, completedModules) };
  });

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-[var(--lms-bg)] text-[var(--lms-text)] font-sans overflow-x-hidden">
      {/* Glow ambient di bagian atas halaman */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] max-w-[120%] h-[380px] pointer-events-none z-0 page-ambient-glow"
      />

      <header className="relative z-10 w-full px-6 py-6 sm:px-10 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--lms-text-muted)] hover:text-[var(--lms-accent-text)] transition-colors duration-200 group rounded-lg px-2 py-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lms-accent-text)]"
        >
          <FiArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
          <span>Kembali ke Beranda</span>
        </Link>
        <ThemeToggle />
      </header>

      <main className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 flex-grow flex flex-col justify-center">
        <section className="text-center max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-gradient-software">
            Pilih Jalur Kelaz
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[var(--lms-text-muted)] leading-relaxed max-w-2xl mx-auto">
            Pilih jalur belajar: Main Quest untuk fondasi web, Side Quest untuk eksplorasi tools, atau AI Quest untuk kecerdasan buatan.
          </p>
        </section>

        {loading && (
          <div className="flex justify-center py-20">
            <div className="animate-pulse text-[var(--lms-accent-text)] font-bold">
              Memuat Jalur...
            </div>
          </div>
        )}

        {error && (
          <div className="max-w-md mx-auto text-center bg-[var(--lms-surface)] p-10 rounded-3xl border border-[var(--lms-border)]">
            <h2 className="text-xl font-black text-red-400 mb-3">Gagal Memuat Jalur</h2>
            <p className="text-[var(--lms-text-muted)] text-sm">{error.message}</p>
          </div>
        )}

        {!loading && !error && (
          <section className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {daftar.map(({ track, total, selesai }) => {
              const Ikon = IKON[track.ikon] ?? FiCompass;
              const persen = total > 0 ? Math.round((selesai / total) * 100) : 0;
              const kosong = total === 0;
              const unggulan = track.unggulan === true;

              return (
                <Link
                  key={track.slug}
                  to={`/materi/${track.slug}`}
                  className="group bg-[var(--lms-surface)] rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 relative shadow-xl hover:shadow-2xl hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lms-accent-text)]"
                >
                  <div>
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-200 ${
                        unggulan
                          ? 'bg-[var(--color-software-teal)]/15 border border-[var(--lms-accent-text)]/40 text-[var(--lms-accent-text)]'
                          : 'bg-[var(--lms-surface-3)] border border-[var(--lms-border)] text-[var(--lms-text-muted)] group-hover:text-[var(--lms-accent-text)] group-hover:border-[var(--lms-accent-text)]/30'
                      }`}
                    >
                      <Ikon size={20} />
                    </div>
                    <h2 className="text-xl font-bold text-[var(--lms-text)] mt-6 tracking-tight">
                      {track.nama}
                    </h2>
                    <p className="text-sm text-[var(--lms-text-muted)] mt-2.5 leading-relaxed">
                      {track.tagline}
                    </p>
                  </div>

                  <div className="mt-8 pt-2">
                    {kosong ? (
                      <span className="text-[11px] tracking-wider text-[var(--lms-text-faint)] uppercase font-semibold">
                        Belum ada materi
                      </span>
                    ) : (
                      <>
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="text-[11px] tracking-wider text-[var(--lms-text-muted)] uppercase font-semibold">
                            PROGRES
                          </span>
                          <span className="text-[var(--lms-accent-2-text)]">
                            {selesai} / {total} modul
                          </span>
                        </div>
                        <div
                          className="w-full h-1 bg-[var(--lms-surface-3)] rounded-full mt-2.5 overflow-hidden"
                          role="progressbar"
                          aria-label={`Progres jalur ${track.nama}`}
                          aria-valuenow={persen}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-valuetext={`${selesai} dari ${total} modul`}
                        >
                          <div
                            className="h-full bg-gradient-to-r from-[var(--color-software-bright)] to-[var(--color-software-tosca)] rounded-full transition-all duration-500"
                            style={{ width: `${persen}%` }}
                          ></div>
                        </div>
                      </>
                    )}
                    <span
                      className={`mt-7 inline-flex items-center gap-2 text-sm transition-colors duration-200 ${
                        unggulan
                          ? 'font-bold text-[var(--lms-text)] group-hover:text-[var(--lms-accent-text)]'
                          : 'font-semibold text-[var(--lms-accent-text)] group-hover:underline'
                      }`}
                    >
                      <span>{kosong ? 'Intip Jalur' : 'Masuk Jalur'}</span>
                      <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </section>
        )}
      </main>

      <footer className="relative z-10 w-full py-6 text-center text-xs text-[var(--lms-text-muted)]">
        <p>© {TAHUN_INI} OXIGEN DIVISI SOFTWARE. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default TrackPickerPage;
