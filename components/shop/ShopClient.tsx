import TextReveal from "@/components/TextReveal";

export default function ShopHero() {
  return (
    <section
      className="
        overflow-hidden
        pb-16
        pt-8
        md:pb-20
        md:pt-14
      "
    >
      <TextReveal
        as="p"
        text="Minimal lighting curated for calm interiors, focused work and warm everyday spaces."
        className="
          max-w-[620px]
          text-xl
          font-medium
          leading-[1.2]
          tracking-[-0.01em]
          text-[#161310]
          sm:text-[clamp(1.5em,1.5vw,1.5rem)]
        "
      />
    </section>
  );
}
