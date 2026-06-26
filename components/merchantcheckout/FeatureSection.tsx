interface MerchantCheckoutFeatureSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  buttonText: string;
  reverse?: boolean;
}

export default function MerchantCheckoutFeatureSection({
  eyebrow,
  title,
  description,
  buttonText,
  reverse = false,
}: MerchantCheckoutFeatureSectionProps) {
  return (
    <>
      <div className="max-w-6xl mx-auto border-t" />

      <section className="max-w-6xl mx-auto px-5 md:px-10 py-16">
        <div
          className={`flex flex-col lg:flex-row gap-16 items-center ${
            reverse ? "lg:flex-row-reverse" : ""
          }`}
        >
          <div className="flex-1">
            <p className="uppercase tracking-wider text-xs text-gray-400 font-semibold">
              {eyebrow}
            </p>

            <h2 className="mt-3 text-3xl font-bold text-blue-600">
              {title}
            </h2>

            <p className="mt-4 text-gray-600">
              {description}
            </p>

            <button className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-white font-semibold">
              {buttonText}
            </button>
          </div>

          <div className="flex-1">
            <div className="h-[260px] rounded-2xl bg-gradient-to-br from-slate-100 to-blue-100" />
          </div>
        </div>
      </section>
    </>
  );
}