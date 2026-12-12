import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import useProgressStore from '../store/useProgressStore';
import useDataLoader from '../hooks/useDataLoader';
import { findModuleContext, getTrack } from '../services/dataService';
import ThemeToggle from '../components/ThemeToggle';
import { BookRibbonIcon, ChecklistIcon, PsikologisIcon } from '../components/ModuleCardIcons';

const ModuleHubPage = () => {
    const { track: slugTrack, id } = useParams();
    const navigate = useNavigate();

    const completedModules = useProgressStore((state) => state.completedModules);
    const isCompleted = completedModules.includes(parseInt(id));

    const { data: kurikulum, loading } = useDataLoader('kurikulum');

    // Track diambil dari URL; bila URL dibuat tanpa track, resolve dari id modul.
    const konteks = findModuleContext(kurikulum, id);
    const track = getTrack(kurikulum, slugTrack) ?? konteks?.track ?? null;
    const moduleData = konteks?.modul ?? null;
    const siap = !loading && Boolean(kurikulum);

    if (!siap) return (
        <div className="relative min-h-screen bg-[var(--lms-bg)] flex items-center justify-center">
            <div className="absolute top-4 right-4">
                <ThemeToggle />
            </div>
            <div className="animate-pulse text-[var(--lms-accent-text)] font-bold">Memuat Hub...</div>
        </div>
    );

    if (!moduleData || !track) return (
        <div className="relative min-h-screen bg-[var(--lms-bg)] flex items-center justify-center p-6">
            <div className="absolute top-4 right-4">
                <ThemeToggle />
            </div>
            <div className="max-w-md text-center bg-[var(--lms-surface)] p-10 rounded-3xl border border-[var(--lms-border)]">
                <h1 className="text-2xl font-black text-red-400 mb-3">Modul Tidak Ditemukan</h1>
                <p className="text-[var(--lms-text-muted)] text-sm mb-6">
                    Tidak ada modul dengan ID <span className="text-[var(--lms-text)] font-bold">{id}</span>.
                </p>
                <Link
                    to="/materi"
                    className="inline-block w-full py-3 bg-[var(--lms-accent-bg)] text-black font-black rounded-xl"
                >
                    Pilih Jalur Kelaz
                </Link>
            </div>
        </div>
    );

    // Tiga aksi modul. Aksen per kartu dari token tema (termasuk --lms-accent-warm)
    // supaya konsisten dan tetap terbaca di mode terang.
    const kartu = [
        {
            key: 'eksplorasi',
            ikon: BookRibbonIcon,
            to: `/eksplorasi/${id}`,
            badge: 'Materi Inti • ~10 mnt',
            judul: 'Eksplorasi Konsep',
            deskripsi: 'Pelajari teori dasar, baca dokumentasi, dan pahami studi kasus dari materi ini secara terstruktur.',
            cta: 'Mulai Membaca',
            aksen: 'var(--lms-accent-text)',
        },
        {
            key: 'kuis',
            ikon: ChecklistIcon,
            to: `/kuis/${id}`,
            badge: 'Evaluasi • Min. Skor 70%',
            judul: 'Knowledge Check',
            deskripsi: 'Uji pemahamanmu dari Eksplorasi Konsep. Dapatkan skor minimal 70% untuk menyelesaikan modul ini!',
            cta: 'Mulai Evaluasi',
            aksen: 'var(--lms-accent-2-text)',
        },
        {
            key: 'debug',
            ikon: PsikologisIcon,
            to: `/eksplorasi/${id}?view=debug`,
            badge: 'Mindset & Wellness',
            judul: 'Debugging Jiwa',
            deskripsi: 'Bukan tentang motivasi sesaat, tetapi tentang bertumbuh setiap hari.',
            cta: 'Perkuat Mental',
            aksen: 'var(--lms-accent-warm)',
        },
    ];

    return (
        <div className="relative min-h-screen bg-[var(--lms-bg)] text-[var(--lms-text)] font-sans flex flex-col overflow-x-hidden">
            {/* Glow ambient, konsisten dengan halaman jalur */}
            <div
                aria-hidden="true"
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] max-w-[120%] h-[380px] pointer-events-none z-0 page-ambient-glow"
            />

            <div className="relative z-10 max-w-5xl mx-auto w-full px-5 sm:px-6 py-6 md:py-10">
                {/* Top bar */}
                <div className="flex items-center justify-between mb-10 md:mb-14">
                    <button
                        onClick={() => navigate(`/materi/${track.slug}`)}
                        className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--lms-text-muted)] hover:text-[var(--lms-accent-text)] transition-colors duration-200 rounded-lg px-2 py-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lms-accent-text)]"
                    >
                        <FiArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
                        <span>Kembali ke {track.nama}</span>
                    </button>
                    <ThemeToggle />
                </div>

                {/* Header modul (gradien + subtitle, konsisten dengan halaman jalur) */}
                <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gradient-software">
                        {moduleData.title}
                    </h1>
                    <p className="mt-3.5 text-sm md:text-base text-[var(--lms-text-muted)] leading-relaxed">
                        Pusat aktivitas pembelajaran modul: pelajari materi, uji pemahaman, dan bangun konsistensi belajar setiap saat.
                    </p>
                    {isCompleted && (
                        <span className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase text-[var(--lms-accent-text)] border border-[color-mix(in_srgb,var(--lms-accent-text)_40%,transparent)] bg-[color-mix(in_srgb,var(--lms-accent-text)_12%,transparent)]">
                            <FiCheckCircle size={14} />
                            Modul Selesai
                        </span>
                    )}
                </div>

                {/* Pilihan aksi modul */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch">
                    {kartu.map((c) => {
                        const Ikon = c.ikon;
                        return (
                            <Link
                                key={c.key}
                                to={c.to}
                                style={{ '--hub-accent': c.aksen }}
                                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--lms-border)] bg-[var(--lms-surface)] p-6 shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-[color-mix(in_srgb,var(--hub-accent)_45%,transparent)] sm:p-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hub-accent)]"
                            >
                                <span className="pointer-events-none absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-[color-mix(in_srgb,var(--hub-accent)_55%,transparent)] to-transparent" />

                                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--lms-border)] bg-[color-mix(in_srgb,var(--hub-accent)_10%,transparent)] transition-colors duration-200 group-hover:bg-[color-mix(in_srgb,var(--hub-accent)_20%,transparent)]">
                                    <Ikon className="h-[22px] w-[22px] text-[var(--hub-accent)]" />
                                </div>

                                <span className="mb-3 w-fit rounded-full border border-[color-mix(in_srgb,var(--hub-accent)_35%,transparent)] bg-[color-mix(in_srgb,var(--hub-accent)_10%,transparent)] px-3 py-1 text-[11px] font-semibold tracking-wide text-[var(--hub-accent)]">
                                    {c.badge}
                                </span>

                                <h2 className="mb-2 text-xl font-bold text-[var(--lms-text)]">{c.judul}</h2>
                                <p className="text-sm leading-relaxed text-[var(--lms-text-muted)]">{c.deskripsi}</p>

                                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-[var(--hub-accent)]">
                                    {c.cta}
                                    <FiArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default ModuleHubPage;
