const benefits = [
  {
    title: "Shipping",
    text: "Free tracked shipping",
  },
  {
    title: "Payment",
    text: "Secure checkout",
  },
  {
    title: "Returns",
    text: "30-day returns",
  },
  {
    title: "Support",
    text: "Email support",
  },
];

export default function ProductBenefits() {
  return (
    <div
      className="
        mt-10
        grid grid-cols-2
        gap-x-6 gap-y-7
        font-sans
        text-[15px]
        leading-[1.3]
        text-[#1a1817]
        md:text-[16px]
      "
    >
      {benefits.map((benefit) => (
        <div key={benefit.title}>
          <p className="font-medium">{benefit.title}</p>

          <p className="mt-1 font-normal text-[#1a1817]/70">{benefit.text}</p>
        </div>
      ))}
    </div>
  );
}
