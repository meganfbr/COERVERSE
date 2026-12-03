import { ArrowUpRight, Award, Trophy } from "lucide-react";
import { awardHighlights, musicShowWins } from "../../data/recordsStats";

export default function AwardsShowcase() {
  return (
    <section className="border-t border-black py-16 md:py-20" aria-labelledby="awards-title">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-bold tracking-[0.18em]">03 / ACHIEVEMENTS ARCHIVE</p>
          <h2 id="awards-title" className="mt-4 text-[clamp(2.8rem,7vw,6.6rem)] font-black leading-[0.95] tracking-[-0.06em]">
            THE TROPHY<br />ROOM.
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-[#666666]">Selected milestones, documented and sourced. An evolving fanmade archive.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {awardHighlights.map((award, index) => (
          <article key={award.id} className="group flex min-h-[310px] flex-col justify-between bg-[#111111] p-6 text-white md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.18em] text-[#B7EF54]">{award.event} / {award.year}</p>
                <p className="mt-3 text-[10px] font-bold tracking-[0.2em] text-[#BDBDBD]">{award.kind} / 0{index + 1}</p>
              </div>
              <Trophy aria-hidden="true" size={28} className="text-[#B7EF54]" />
            </div>
            <div>
              <h3 className="max-w-xl text-[clamp(2.1rem,4vw,4rem)] font-black leading-[0.97] tracking-[-0.045em]">{award.award}</h3>
              <p className="mt-5 text-xs font-semibold tracking-[0.12em] text-[#C9C9C9]">{award.detail}</p>
            </div>
            <a href={award.source} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex w-fit items-center gap-2 border-b border-[#B7EF54] pb-1 text-[11px] font-bold tracking-wide text-[#B7EF54] hover:text-white">
              VERIFY AWARD <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </article>
        ))}
      </div>

      <div className="mt-4 flex flex-col gap-5 border border-[#111111] p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div className="flex items-center gap-5">
          <Award aria-hidden="true" size={32} />
          <div>
            <p className="text-[11px] font-bold tracking-[0.17em] text-[#555555]">MUSIC SHOW WINS / {musicShowWins.song}</p>
            <p className="mt-1 text-sm font-medium text-[#666666]">Documented wins for one song (not all-time trophy total)</p>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <span className="text-6xl font-black tracking-tighter tabular-nums">{String(musicShowWins.count).padStart(2, "0")}</span>
          <a href={musicShowWins.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 border-b border-black pb-1 text-[11px] font-bold hover:text-[#2854F4]">
            SOURCE <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
      <p className="mt-3 text-xs text-[#666666]">Highlighted awards only; this is not a complete awards database.</p>
    </section>
  );
}
