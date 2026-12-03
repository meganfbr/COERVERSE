'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ImageIcon } from 'lucide-react';
import {
  photoboothFrames,
  photoboothMembers,
  type FrameId,
  type MemberId,
  type PhotoboothMember,
} from '../../data/photobooth';

export default function PhotoboothStudio() {
  const [step, setStep] = useState<1 | 2>(1);
  const [member, setMember] = useState<MemberId | null>(null);
  const [frame, setFrame] = useState<FrameId | null>(null);
  const selectedMember = photoboothMembers.find((item) => item.id === member);
  const selectedFrame = photoboothFrames.find((item) => item.id === frame);

  return (
    <section className="bg-[#111111] px-5 py-14 text-white md:px-10 md:py-20" aria-labelledby="studio-title">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="mb-3 text-[11px] font-bold tracking-[0.21em] text-[#B7EF54]">THE PHOTOBOOTH STUDIO / 001</p>
            <h2 id="studio-title" className="text-3xl font-black uppercase tracking-[-0.045em] sm:text-5xl">
              {step === 1 ? '01 / CHOOSE YOUR MEMBER' : '02 / CHOOSE YOUR FRAME'}
            </h2>
            <p className="mt-3 text-sm text-[#B7B7B7]">
              {step === 1 ? 'Pick your bias. Your photostrip starts here.' : 'Choose the frame that fits your mood.'}
            </p>
          </div>
          <span className="text-xs font-semibold tracking-[0.18em] text-[#B7B7B7]">STEP 0{step} / 06</span>
        </div>

        <div className="mt-8 grid grid-cols-6 gap-2" aria-label={`Step ${step} of 6`}>
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className={`h-[5px] ${index < step ? 'bg-[#B7EF54]' : 'bg-[#3A3A3A]'}`} />
          ))}
        </div>

        {step === 1 ? (
          <div className="mt-11 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-5">
            {photoboothMembers.map((item) => (
              <MemberCard key={item.id} item={item} selected={member === item.id} onSelect={() => { setMember(item.id); setFrame(null); }} />
            ))}
          </div>
        ) : (
          <div className="mt-11">
            <div className="mb-6 bg-[#B7EF54] px-5 py-4 text-xs font-black tracking-[0.18em] text-[#111111]">
              {selectedMember?.name ?? 'MEMBER'} / AVAILABLE PHOTO FRAMES
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {photoboothFrames.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setFrame(item.id)}
                  aria-pressed={frame === item.id}
                  className={`group relative flex flex-col items-center border p-6 text-left transition-colors sm:p-8 ${frame === item.id ? 'border-[#B7EF54] bg-[#242424]' : 'border-[#444] bg-[#1B1B1B] hover:border-white'}`}
                >
                  <div className="flex w-full items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-semibold tracking-[0.2em] text-[#B7EF54]">FRAME {item.letter}</div>
                      <div className="mt-2 text-3xl font-black tracking-tight">{item.name}</div>
                      <div className="mt-2 text-xs text-[#AAA]">{item.description}</div>
                    </div>
                    {frame === item.id && <Check className="h-6 w-6 text-[#B7EF54]" aria-label="Selected" />}
                  </div>
                  <FramePreview variant={item.id} member={selectedMember?.name ?? 'CORTIS'} />
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12 flex flex-col gap-4 border-t border-[#414141] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            {step === 2 ? (
              <button type="button" onClick={() => setStep(1)} className="inline-flex min-h-12 items-center gap-2 text-sm font-bold tracking-wider hover:text-[#B7EF54]">
                <ArrowLeft size={18} /> BACK
              </button>
            ) : <div className="text-xs font-bold tracking-wider text-[#777]">01 — MEMBER SELECTION</div>}
            <div className="text-xs font-bold tracking-[0.12em] text-[#BBB]" aria-live="polite">
              {step === 1 ? `SELECTED / ${selectedMember?.name ?? 'NONE'}` : `FRAME ${selectedFrame?.letter ?? '—'} ${selectedFrame ? 'SELECTED' : '/ NOT SELECTED'}`}
            </div>
          </div>
          {step === 1 ? (
            <button
              type="button"
              disabled={!member}
              onClick={() => setStep(2)}
              className="inline-flex min-h-14 items-center justify-center gap-3 bg-[#B7EF54] px-6 text-sm font-black tracking-[0.12em] text-[#111] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              CHOOSE FRAME <ArrowRight size={20} />
            </button>
          ) : (
            <div className="flex flex-col items-end gap-2">
              <button type="button" disabled className="inline-flex min-h-14 cursor-not-allowed items-center justify-center gap-3 bg-[#B7EF54] px-6 text-sm font-black tracking-[0.12em] text-[#111] opacity-50" title="Step 03 camera/upload will be implemented next">
                ADD YOUR PHOTO <ArrowRight size={20} />
              </button>
              <span className="text-[11px] text-[#999]">STEP 03 (CAMERA / UPLOAD) — COMING NEXT</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function MemberCard({ item, selected, onSelect }: { item: PhotoboothMember; selected: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`group border p-2 text-left transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7EF54] ${selected ? 'border-white bg-white text-[#111]' : 'border-[#434343] bg-[#1C1C1C] text-white hover:border-[#B7EF54]'}`}
    >
      <div className={`relative flex aspect-[3/4] flex-col justify-between overflow-hidden p-3 ${selected ? 'bg-[#CED3C7]' : 'bg-[#303330]'}`}>
        {item.image ? (
          // Using a configurable path avoids hardcoding incorrect /public member photos.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.image} alt={item.name} className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className={`absolute inset-0 flex items-center justify-center ${selected ? 'text-[#74796F]' : 'text-[#747A72]'}`}>
            <ImageIcon size={44} strokeWidth={1} aria-hidden="true" />
          </div>
        )}
        <span className="relative z-10 self-start bg-[#111111] px-2 py-1 text-[11px] font-bold text-white">{item.number}</span>
        <span className="relative z-10 self-end bg-[#111111] px-2 py-1 text-[10px] font-bold tracking-widest text-white">{selected ? 'SELECTED' : 'CHOOSE'}</span>
      </div>
      <div className="flex items-center justify-between gap-2 px-2 py-4">
        <span className="text-base font-black tracking-[-0.025em] sm:text-lg">{item.name}</span>
        <ArrowRight size={17} aria-hidden="true" />
      </div>
    </button>
  );
}

function FramePreview({ variant, member }: { variant: FrameId; member: string }) {
  const editorial = variant === 'editorial';
  return (
    <div className={`mt-7 w-[165px] p-3 shadow-xl sm:w-[190px] ${editorial ? 'bg-[#B7EF54] text-[#111]' : 'bg-[#F5F3EE] text-[#111]'}`} aria-hidden="true">
      <div className="mb-2 text-center text-[11px] font-black tracking-widest">COERVERSE</div>
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className={`mb-1 flex aspect-[4/3] items-center justify-center text-[10px] font-black tracking-[0.1em] ${editorial ? 'bg-[#222] text-white' : 'bg-[#D7D7D7] text-[#555]'}`}>
          {index % 2 === 0 ? member : 'YOUR PHOTO'}
        </div>
      ))}
      <div className="pt-1 text-center text-[10px] font-black tracking-wide">YOU × {member}</div>
    </div>
  );
}
