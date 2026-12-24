import { ChevronRight } from 'lucide-react';

export function ExpandingGenreGrid() {
    return (
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-[#121212] rounded-xl border border-white/10">
            {/* 1. Action Card (Collapsed State) */}
            <div className="
            relative rounded-2xl transition-all duration-500 ease-out cursor-pointer border border-white/5
            col-span-1 row-span-1 bg-white/5 hover:bg-[#ff4d6d]/20 hover:border-[#ff4d6d]/50 hover:scale-[1.02] active:scale-95
            flex items-center justify-center min-h-[7.5rem] p-4 min-w-0
        ">
                <h3 className="text-sm md:text-xl font-bold text-white uppercase tracking-widest text-center break-words">
                    Action
                </h3>
            </div>

            {/* 2. Action Card (Expanded State) */}
            <div className="
            @container relative rounded-2xl transition-all duration-500 ease-out border border-white/5
            col-span-1 md:col-span-3 row-span-1 md:row-span-2 bg-[#121212] border-[#e63946]/30 ring-1 ring-[#e63946]/20 z-10 min-w-0
        ">
                <div className="h-full flex flex-col p-4 md:p-8 pb-3 min-w-0">
                    <div className="flex justify-between items-start mb-6">
                        <div className="min-w-0">
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-2 font-serif break-words">Action</h2>
                            <div className="h-1 w-20 bg-[#e63946] rounded-full"></div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 @sm:grid-cols-2 @md:grid-cols-3 @lg:grid-cols-5 gap-4">
                        <AnimeCard
                            title="Demon Slayer: Kimetsu no Yaiba"
                            img="https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx101922-WBsBl0ClmgYL.jpg"
                        />
                        <AnimeCard
                            title="My Hero Academia"
                            img="https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21459-nYh85uj2Fuwr.jpg"
                        />
                        <AnimeCard
                            title="Hunter x Hunter (2011)"
                            img="https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx11061-y5gsT1hoHuHw.png"
                        />
                        <AnimeCard
                            title="ONE PIECE"
                            img="https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21-ELSYx3yMPcKM.jpg"
                        />
                        <AnimeCard
                            title="Fullmetal Alchemist: Brotherhood"
                            img="https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx5114-nSWCgQlmOMtj.jpg"
                        />
                    </div>

                    <div className="mt-auto pt-4 flex justify-end">
                        <a className="min-h-11 px-2 rounded-lg text-sm font-bold text-[#b0b0b0] hover:text-white uppercase tracking-widest inline-flex items-center gap-1 transition-colors cursor-pointer">
                            View All Action <ChevronRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

function AnimeCard({ title, img }) {
    return (
        <div className="group relative rounded-lg bg-[#181818] border border-white/5 cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_15px_#f80000] hover:ring-1 hover:ring-[#ff4d6d] flex flex-col min-w-0">
            <div className="aspect-[2/3] w-full relative overflow-hidden rounded-t-lg">
                <img alt={title} width={230} height={345} loading="lazy" decoding="async" className="w-full h-full object-cover" src={img} />
            </div>
            <div className="p-3 bg-[#181818] rounded-b-lg flex-1 flex items-start min-w-0">
                <h3 className="text-white font-bold text-xs md:text-sm leading-snug break-words w-full">{title}</h3>
            </div>
        </div>
    );
}
