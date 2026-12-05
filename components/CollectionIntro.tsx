import TextReveal from "@/components/TextReveal";

export default function CollectionIntro() {
  return (
    <section
      className="
        relative w-full
        bg-[#fbfbf9]
        px-4 pt-14 pb-12
        text-[#161310]
        md:px-[1.5vw]
        md:pt-[3vw]
      "
    >
      <h1
        className="
          w-full
          font-sans font-medium
          text-[clamp(24px,6.5vw,34px)]
          leading-[0.95]
          tracking-[-0.035em]

          indent-[20%]
          md:w-[94%]
          md:text-[3.3vw]
          md:indent-[39%]
        "
      >
        A quiet collection built around warm materials, soft silhouettes and
        considered light. Each piece is thoughtfully selected to bring warmth
        and a sense of calm into everyday spaces, creating an inviting
        atmosphere that feels effortless and timeless.
      </h1>
    </section>
  );
}
