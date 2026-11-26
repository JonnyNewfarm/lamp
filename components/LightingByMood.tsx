import TextReveal from "@/components/TextReveal";

export default function LightingByMood() {
  return (
    <section
      id="moods"
      className="
        relative
        bg-[#eeeeec]
        px-5
        py-16
        text-[#1a1817]
        md:py-32
      "
    >
      <div
        className="
          flex
          w-full
          flex-col
          items-start
          gap-10
          md:flex-row
          md:justify-between
          md:gap-12
          lg:gap-20
        "
      >
        {/* LEFT — IMAGE */}
        <div
          className="
            w-[65%]
            shrink-0
            md:w-[22%]
            lg:w-[17%]
          "
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/bymood.jpg"
            alt="Lighting in a calm interior"
            loading="lazy"
            draggable={false}
            className="
              block
              h-auto
              w-full
              select-none
              object-cover
            "
          />
        </div>

        {/* RIGHT — TEXT */}
        <div
          className="
            ml-auto
            w-full
            min-w-0
            max-w-[1050px]
            md:flex-1
            md:pt-16
            lg:pt-50
          "
        >
          <TextReveal
            text="Calero Studio curates minimal lighting for calm interiors — from focused desk setups to warm evening corners and soft everyday spaces."
            delay={0.08}
            duration={0.85}
            spread={0.15}
            amount={0.15}
            className="
              text-[clamp(24px,3.9vw,65px)]
              leading-[1.12]
              tracking-[-0.025em]
              text-[#161310]
            "
          />
        </div>
      </div>
    </section>
  );
}
