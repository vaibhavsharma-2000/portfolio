import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp } from 'lucide-react';

const GENRE_CATALOG = [
    {
        id: 'action',
        label: 'Action',
        titles: [
            {
                id: 'demon-slayer',
                title: 'Demon Slayer: Kimetsu no Yaiba',
                year: '2019',
                studio: 'ufotable',
                episodes: '26 Episodes',
                match: '94% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx101922-WBsBl0ClmgYL.jpg',
            },
            {
                id: 'mha',
                title: 'My Hero Academia',
                year: '2016',
                studio: 'Bones',
                episodes: '13 Episodes',
                match: '89% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21459-nYh85uj2Fuwr.jpg',
            },
            {
                id: 'hxh',
                title: 'Hunter x Hunter (2011)',
                year: '2011',
                studio: 'Madhouse',
                episodes: '148 Episodes',
                match: '92% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx11061-y5gsT1hoHuHw.png',
            },
            {
                id: 'one-piece',
                title: 'ONE PIECE',
                year: '1999',
                studio: 'Toei Animation',
                episodes: '1000+ Episodes',
                match: '87% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21-ELSYx3yMPcKM.jpg',
            },
            {
                id: 'fmab',
                title: 'Fullmetal Alchemist: Brotherhood',
                year: '2009',
                studio: 'Bones',
                episodes: '64 Episodes',
                match: '95% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx5114-nSWCgQlmOMtj.jpg',
            },
            {
                id: 'aot',
                title: 'Attack on Titan',
                year: '2013',
                studio: 'Wit Studio',
                episodes: '25 Episodes',
                match: '96% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx16498-73IhOXpJZiMF.jpg',
            },
            {
                id: 'jjk',
                title: 'JUJUTSU KAISEN',
                year: '2020',
                studio: 'MAPPA',
                episodes: '24 Episodes',
                match: '93% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-bbBWj4pEFseh.jpg',
            },
            {
                id: 'vinland',
                title: 'Vinland Saga',
                year: '2019',
                studio: 'Wit Studio',
                episodes: '24 Episodes',
                match: '91% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx101348-2bG9E5xV6x8x.jpg',
            },
        ],
    },
    {
        id: 'sci-fi',
        label: 'Sci-Fi',
        titles: [
            {
                id: 'steins-gate',
                title: 'Steins;Gate',
                year: '2011',
                studio: 'White Fox',
                episodes: '24 Episodes',
                match: '96% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx9253-7pdcVzQSkTiT.jpg',
            },
            {
                id: 'cowboy-bebop',
                title: 'Cowboy Bebop',
                year: '1998',
                studio: 'Sunrise',
                episodes: '26 Episodes',
                match: '94% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1-CXtrrkMpJ83p.png',
            },
            {
                id: 'psycho-pass',
                title: 'PSYCHO-PASS',
                year: '2012',
                studio: 'Production I.G',
                episodes: '22 Episodes',
                match: '91% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx13601-iJSU022x7s8z.jpg',
            },
            {
                id: 'edgerunners',
                title: 'Cyberpunk: Edgerunners',
                year: '2022',
                studio: 'Trigger',
                episodes: '10 Episodes',
                match: '93% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx120377-p35F6T6rX7pU.jpg',
            },
            {
                id: 'code-geass',
                title: 'Code Geass: Lelouch of the Rebellion',
                year: '2006',
                studio: 'Sunrise',
                episodes: '25 Episodes',
                match: '90% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1575-ZpodAClx8738.jpg',
            },
            {
                id: 'evangelion',
                title: 'Neon Genesis Evangelion',
                year: '1995',
                studio: 'Gainax',
                episodes: '26 Episodes',
                match: '92% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx30-M1tA333F267z.jpg',
            },
            {
                id: 'dr-stone',
                title: 'Dr. STONE',
                year: '2019',
                studio: 'TMS Entertainment',
                episodes: '24 Episodes',
                match: '88% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx105333-b24349749689.jpg',
            },
            {
                id: 'trigun',
                title: 'Trigun',
                year: '1998',
                studio: 'Madhouse',
                episodes: '26 Episodes',
                match: '89% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx6-1623640446.jpg',
            },
        ],
    },
    {
        id: 'mystery',
        label: 'Mystery',
        titles: [
            {
                id: 'death-note',
                title: 'Death Note',
                year: '2006',
                studio: 'Madhouse',
                episodes: '37 Episodes',
                match: '95% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1535-lawCwhzhi96X.jpg',
            },
            {
                id: 'monster',
                title: 'Monster',
                year: '2004',
                studio: 'Madhouse',
                episodes: '74 Episodes',
                match: '94% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx19-ham53GsSXSY1.jpg',
            },
            {
                id: 'erased',
                title: 'ERASED',
                year: '2016',
                studio: 'A-1 Pictures',
                episodes: '12 Episodes',
                match: '91% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21234-bessgnn55275.jpg',
            },
            {
                id: 'odd-taxi',
                title: 'ODDTAXI',
                year: '2021',
                studio: 'OLM / P.I.C.S.',
                episodes: '13 Episodes',
                match: '92% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx128547-938239423.jpg',
            },
            {
                id: 'hyouka',
                title: 'Hyouka',
                year: '2012',
                studio: 'Kyoto Animation',
                episodes: '22 Episodes',
                match: '89% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx12189-294294294.jpg',
            },
            {
                id: 'promised-neverland',
                title: 'The Promised Neverland',
                year: '2019',
                studio: 'CloverWorks',
                episodes: '12 Episodes',
                match: '90% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx101759-fiuHFTN23823.jpg',
            },
            {
                id: 'baccano',
                title: 'Baccano!',
                year: '2007',
                studio: 'Brain\'s Base',
                episodes: '13 Episodes',
                match: '88% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx2251-123123123.jpg',
            },
            {
                id: 'link-click',
                title: 'Link Click',
                year: '2021',
                studio: 'Studio LAN',
                episodes: '11 Episodes',
                match: '93% Vibe Match',
                img: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx126403-123123123.jpg',
            },
        ],
    },
];

export function ExpandingGenreGrid() {
    const [expandedGenreId, setExpandedGenreId] = useState('action');
    const [selectedTitleId, setSelectedTitleId] = useState('demon-slayer');
    const [showAll, setShowAll] = useState(false);

    const activeGenre = GENRE_CATALOG.find((g) => g.id === expandedGenreId) || null;
    const visibleTitles = activeGenre ? (showAll ? activeGenre.titles : activeGenre.titles.slice(0, 5)) : [];
    const selectedTitle =
        activeGenre?.titles.find((item) => item.id === selectedTitleId) || activeGenre?.titles[0] || null;
    const hiddenCount = activeGenre ? Math.max(0, activeGenre.titles.length - 5) : 0;

    const handleGenreToggle = (genreId) => {
        if (expandedGenreId === genreId) {
            setExpandedGenreId(null);
            setShowAll(false);
            return;
        }
        const nextGenre = GENRE_CATALOG.find((g) => g.id === genreId);
        setExpandedGenreId(genreId);
        setSelectedTitleId(nextGenre?.titles[0]?.id ?? null);
        setShowAll(false);
    };

    return (
        <div className="@container w-full p-4 @sm:p-5 bg-[#111113] rounded-2xl border border-white/10 shadow-2xl min-w-0">
            {/* Interactive Genre Selector Bento Tiles */}
            <div className="grid grid-cols-1 @xs:grid-cols-3 gap-3">
                {GENRE_CATALOG.map((genre) => {
                    const isExpanded = expandedGenreId === genre.id;
                    return (
                        <button
                            key={genre.id}
                            type="button"
                            aria-expanded={isExpanded}
                            aria-controls="animind-genre-portal"
                            onClick={() => handleGenreToggle(genre.id)}
                            className={`min-h-11 py-3 px-4 rounded-xl border text-xs font-semibold tracking-widest uppercase transition-all duration-200 cursor-pointer break-words focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946] ${
                                isExpanded
                                    ? 'border-[#e63946]/60 bg-[#e63946]/10 text-white shadow-[0_0_20px_rgba(230,57,70,0.15)]'
                                    : 'border-white/10 bg-[#18181b] text-zinc-400 hover:bg-[#1f1f24] hover:text-zinc-200 hover:border-white/20'
                            }`}
                        >
                            {genre.label}
                        </button>
                    );
                })}
            </div>

            {/* Expanded Genre Viewing Portal */}
            <AnimatePresence initial={false} mode="wait">
                {activeGenre ? (
                    <motion.div
                        key={activeGenre.id}
                        id="animind-genre-portal"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="@container mt-5 rounded-xl border border-[#e63946]/25 bg-[#0c0c0e] p-4 @sm:p-6 min-w-0"
                    >
                        {/* Portal Header */}
                        <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                            <div className="min-w-0">
                                <h3 className="font-serif text-3xl md:text-4xl font-bold text-white tracking-tight break-words">
                                    {activeGenre.label}
                                </h3>
                                <div className="mt-2 h-1 w-14 bg-[#e63946] rounded-full" />
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setExpandedGenreId(null);
                                    setShowAll(false);
                                }}
                                className="inline-flex items-center gap-1.5 min-h-11 px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.02] hover:bg-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946]"
                            >
                                <span>Collapse</span>
                                <ChevronUp className="w-3.5 h-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
                            </button>
                        </div>

                        {/* Anime Poster Cards */}
                        <div className="grid grid-cols-1 @sm:grid-cols-2 @md:grid-cols-3 @lg:grid-cols-5 gap-3 mb-4">
                            {visibleTitles.map((anime) => (
                                <AnimeCard
                                    key={anime.id}
                                    title={anime.title}
                                    img={anime.img}
                                    isSelected={selectedTitle?.id === anime.id}
                                    onSelect={() => setSelectedTitleId(anime.id)}
                                />
                            ))}
                        </div>

                        {/* Slim Dark Inline Preview Strip */}
                        {selectedTitle && (
                            <div
                                role="status"
                                aria-live="polite"
                                className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#141418] border border-white/10 mb-5 min-w-0"
                            >
                                <div className="min-w-0">
                                    <p className="text-sm font-semibold text-white break-words">
                                        {selectedTitle.title}
                                    </p>
                                    <p className="text-xs text-zinc-400 mt-0.5 break-words">
                                        {selectedTitle.year} · {selectedTitle.studio} · {selectedTitle.episodes}
                                    </p>
                                </div>
                                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#e63946]/15 border border-[#e63946]/30 text-[11px] font-semibold text-[#ff4d6d] break-words">
                                    {selectedTitle.match}
                                </span>
                            </div>
                        )}

                        {/* Portal Footer: Toggle Additional Titles */}
                        {hiddenCount > 0 && (
                            <div className="flex justify-end">
                                <button
                                    type="button"
                                    aria-expanded={showAll}
                                    onClick={() => setShowAll((prev) => !prev)}
                                    className="inline-flex items-center justify-center min-h-11 px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 text-xs font-medium text-zinc-200 transition-colors cursor-pointer text-center break-words focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946]"
                                >
                                    {showAll
                                        ? `Show Fewer ${activeGenre.label} Titles`
                                        : `Show ${hiddenCount} More ${activeGenre.label} Titles`}
                                </button>
                            </div>
                        )}
                    </motion.div>
                ) : (
                    <motion.div
                        key="collapsed-hint"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="mt-4 rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-4 py-6 text-center"
                    >
                        <p className="text-xs text-zinc-400 break-words">
                            Select any genre tile above to expand its Bento viewing portal in place.
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function AnimeCard({ title, img, isSelected, onSelect }) {
    const [imgError, setImgError] = useState(false);

    return (
        <button
            type="button"
            onClick={onSelect}
            aria-pressed={isSelected}
            aria-label={`Preview ${title}`}
            className={`group relative w-full rounded-lg bg-[#181818] text-left transition-all duration-200 cursor-pointer flex flex-col min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946] ${
                isSelected
                    ? 'border-2 border-[#e63946] ring-2 ring-[#e63946]/30'
                    : 'border border-white/10 hover:border-white/30 hover:scale-[1.02]'
            }`}
        >
            <div className="aspect-[2/3] w-full relative overflow-hidden rounded-t-lg bg-zinc-900">
                {!imgError ? (
                    <img
                        alt={title}
                        width={230}
                        height={345}
                        loading="lazy"
                        decoding="async"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover"
                        src={img}
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#e63946]/25 via-[#18181b] to-[#0c0c0e] flex items-center justify-center p-3 text-center">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-white/70 break-words">
                            {title}
                        </span>
                    </div>
                )}
            </div>
            <div className="p-2.5 bg-[#181818] rounded-b-lg flex-1 flex items-start min-w-0 w-full">
                <span className="text-xs font-semibold text-white leading-snug break-words w-full">{title}</span>
            </div>
        </button>
    );
}
