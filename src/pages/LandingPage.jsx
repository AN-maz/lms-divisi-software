import { Link } from 'react-router-dom';
import { FaYoutube, FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import useDataLoader from '../hooks/useDataLoader';
import ThemeToggle from '../components/ThemeToggle';

// Dihitung sekali di luar render (fungsi impure: tidak boleh dipanggil saat render)
const TAHUN_INI = new Date().getFullYear();

const LandingPage = () => {
  const { data: mentorsData } = useDataLoader('mentors');
  const mentors = mentorsData ?? [];

  return (
    <div className="min-h-screen bg-[var(--lms-bg)] text-[var(--lms-text)] font-sans flex flex-col overflow-x-hidden">

      {/* --- NAVBAR --- */}
      <header className="relative z-20 flex w-full items-center justify-between px-6 py-5 md:px-10 md:py-6">
        <Link
          to="/"
          aria-label="OXIGEN Divisi Software Home"
          className="flex items-center gap-3.5 rounded-lg p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lms-accent-text)]"
        >
          <img src="/software.png" alt="Logo Divisi" className="h-9 w-auto object-contain" />
          <div className="flex flex-col leading-none">
            <span className="text-lg font-extrabold tracking-wide text-[var(--lms-text)]">OXIGEN</span>
            <span className="mt-1 text-[10px] font-bold tracking-[0.14em] text-[var(--lms-accent-text)]">DIVISI SOFTWARE</span>
          </div>
        </Link>
        <ThemeToggle />
      </header>

      {/* --- HERO SECTION --- */}
      <main className="relative flex min-h-[calc(100svh-var(--lms-header-height))] flex-grow flex-col items-center justify-center overflow-hidden px-6 py-12 text-center md:py-20">
        <div
          aria-hidden="true"
          className="hero-ambient-glow pointer-events-none absolute inset-0 z-0"
        />
        <section className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center">
          <h1 className="mb-6 text-balance text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl lg:text-[64px]">
            <span className="block text-[var(--lms-text)]">Tingkatkan Skill Web-mu</span>
            <span className="mt-1 block text-gradient-software">Secara Terstruktur</span>
          </h1>

          <p className="mb-10 mt-6 max-w-2xl text-balance text-base font-normal leading-relaxed text-[var(--lms-text-body)] sm:text-lg">
            Media pembelajaran interaktif khusus untuk anggota Divisi Software Universitas Teknologi Bandung. Pelatihan untuk membantu kalian di acara OXIGEN GALAXY!
          </p>

          <Link
            to="/materi"
            className="btn-gradient-software inline-flex items-center justify-center gap-3 rounded-full px-9 py-4 text-base font-extrabold tracking-tight"
          >
            <span>Masuk ke Ruang Belajar</span>
            <FiArrowRight size={18} />
          </Link>
        </section>
      </main>

      {/* --- SECTION TIM SOFTWARE --- */}
      <section className="team-grid-pattern relative py-20">
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-bold leading-snug tracking-tight text-[var(--lms-text)] sm:text-4xl md:text-[42px]">
              Di Balik Layar <span className="text-gradient-software">Divisi Software</span>
            </h2>
            <p className="mt-3 text-balance text-sm font-normal leading-relaxed text-[var(--lms-team-description)] md:text-[15px]">
              Kenalan dengan tim pengurus periode 2025-2026 yang menyusun kurikulum pembelajaran ini. Mau farming aura dulu YGY
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 lg:gap-8" aria-label="Anggota Divisi Software">
            {mentors.map((mentor) => (
              <article
                key={mentor.id}
                className="member-card flex flex-col overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--lms-team-photo-bg)]">
                  <img
                    src={mentor.image}
                    alt={mentor.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute left-3.5 top-3.5">
                    <span className="team-badge inline-flex items-center rounded-md px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider">
                      {mentor.tag}
                    </span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="team-photo-fade pointer-events-none absolute inset-x-0 bottom-0 h-16"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="mb-5">
                    <h3 className="text-xl font-bold leading-snug tracking-normal text-[var(--lms-text)]">
                      {mentor.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-widest text-[var(--lms-team-role)]">
                      {mentor.subtitle}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {mentor.stats.map((stat) => (
                      <div key={stat.label}>
                        <div className="mb-1.5 flex items-center justify-between text-xs">
                          <span className="font-medium text-[var(--lms-team-label)]">{stat.label}</span>
                          <span className="font-bold text-[var(--lms-text)]">{stat.value}</span>
                        </div>
                        <div
                          className="team-track h-2 w-full overflow-hidden rounded-full"
                          role="progressbar"
                          aria-valuenow={stat.value}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={stat.label}
                        >
                          <div
                            className="progress-bar-software h-full rounded-full"
                            style={{ width: `${stat.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>


      <footer className="bg-[var(--lms-bg)] text-[var(--lms-text)] pt-16 pb-8 px-6 md:px-12 relative overflow-hidden border-t border-[var(--lms-border)]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-software-teal)] rounded-full mix-blend-screen filter blur-[150px] opacity-10 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">

          <div>
            <div className="flex items-center gap-3 mb-6">

              <img src="/oxigen.webp" alt="OXIGEN Logo" className="h-14 w-auto white brightness-200" />
            </div>
            <p className="text-sm text-[var(--lms-text-muted)] leading-relaxed pr-4 mb-6">
              OXIGEN Universitas Teknologi Bandung is one of the student activity units at the Bandung High School of Technology that focuses on the scope of science and technology.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.youtube.com/@oxigenutb08"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded bg-[var(--lms-surface-3)] border border-[var(--lms-border)] hover:bg-[var(--color-software-tosca)] hover:text-black flex items-center justify-center transition-all"
              >
                <FaYoutube size={18} />
              </a>

              <a
                href="https://github.com/OXIGEN-UniversitasTeknologiBandung"
                rel="noopener noreferrer"
                target="_blank"
                className="w-10 h-10 rounded bg-[var(--lms-surface-3)] border border-[var(--lms-border)] hover:bg-[var(--color-software-tosca)] hover:text-black flex items-center justify-center transition-all"
              >
                <FaGithub size={18} />
              </a>

              <a
                href="https://www.instagram.com/oxigen.utb/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded bg-[var(--lms-surface-3)] border border-[var(--lms-border)] hover:bg-[var(--color-software-tosca)] hover:text-black flex items-center justify-center transition-all"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="https://www.linkedin.com/company/oxigen-stt-bandung"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded bg-[var(--lms-surface-3)] border border-[var(--lms-border)] hover:bg-[var(--color-software-tosca)] hover:text-black flex items-center justify-center transition-all"
              >
                <FaLinkedinIn size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 text-[var(--lms-text)]">Quick Link</h3>
            <ul className="space-y-4 text-sm text-[var(--lms-text-muted)]">
              <li><a href="https://utb-univ.ac.id" target="_blank" rel="noreferrer" className="hover:text-[var(--lms-accent-text)] transition-colors">Universitas Teknologi Bandung</a></li>
              <li><a // aislop-ignore-next-line ai-slop/hardcoded-url -- situs resmi organisasi, bukan URL environment
                href="https://oxigenutb.netlify.app/" target="_blank" rel="noreferrer" className="hover:text-[var(--lms-accent-text)] transition-colors">Oxigen UTB</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 text-[var(--lms-text)]">Contact Us</h3>
            <ul className="space-y-4 text-sm text-[var(--lms-text-muted)]">
              <li><a href="mailto:oxigenutb@utb-univ.ac.id" className="hover:text-[var(--lms-accent-text)] transition-colors">oxigenutb@utb-univ.ac.id</a></li>
              <li className="pt-2 flex items-center gap-2">
                Bandung, Indonesia
              </li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto mt-16 pt-6 border-t border-[var(--lms-border)] flex justify-between items-center relative z-10 text-sm text-[var(--lms-text-faint)]">
          <p>© {TAHUN_INI} <span className="text-[var(--lms-accent-text)]">SOFTWARE</span>-OXIGEN UTB</p>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-10 h-10 rounded bg-[var(--lms-surface-3)] border border-[var(--lms-border)] hover:bg-[var(--color-software-tosca)] hover:text-black flex items-center justify-center transition-all"
            >
              ↑
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default LandingPage;