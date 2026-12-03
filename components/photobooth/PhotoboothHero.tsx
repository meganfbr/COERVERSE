import Image from "next/image";

export default function PhotoboothHero() {
  return (
    <section className="overflow-hidden bg-[#E9E9E9] px-6 py-12 text-[#111111] md:px-12 md:py-16">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12">

        {/* Left: Editorial Header */}
        <div className="lg:col-span-6">
          <p className="text-[11px] font-bold tracking-wider">
            INTERACTIVE FAN STUDIO / ISSUE 001
          </p>

          <h1 className="mt-5 text-[clamp(2.9rem,5.5vw,5.4rem)] font-black leading-[0.94] tracking-[-0.055em]">
          PHOTO TEST
          PHOTO WITH<br />YOUR BIAS.
          </h1>

          <p className="mt-6 max-w-[440px] text-xs font-medium tracking-wide text-[#777777]">
            CAPTURE YOUR MOMENT. CREATE YOUR OWN EDITORIAL FRAME.
          </p>
        </div>

            
        {/* Right: Original CORTIS Photostrip Artwork */}
        <div className="flex items-center justify-center lg:col-span-6 lg:justify-end">
        <Image
            src="/image/Album/image16.svg"
            alt="Two CORTIS photostrips featuring the members"
            width={683}
            height={836}
            unoptimized
            priority
            className="h-auto w-full max-w-[470px] object-contain"
        />
        </div>
      </div>
    </section>
  );
}
