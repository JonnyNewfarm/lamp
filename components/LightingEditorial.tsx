import TextReveal from "@/components/TextReveal";

export default function LightingEditorial() {
  return (
    <section
      className="
        relative
        flex w-full justify-end
        bg-[#fbfbf9]
        px-4
        pt-10
        pb-24
        text-[#161310]
        md:px-[1.5vw]
        md:pt-[4vw]
        md:pb-[14vw]
      "
    >
      <TextReveal
        as="p"
        text="Every room has its own rhythm. Light gives it character."
        duration={0.9}
        spread={0.2}
        amount={0.2}
        className="
          w-[90%]
          font-sans font-medium
          text-[24px]
          leading-[0.95]
          tracking-[-0.035em]
          indent-[25%]
          md:w-[57%]
          md:text-[3.6vw]
          md:indent-[25%]
        "
      />
    </section>
  );
}
