const features = [
  {
    title: "Turn your insights into trades.",
    description:
      "Trade your predictions on thousands of real world events across sports, politics, crypto, culture and more.",
    cta: "Learn more",
    href: "#",
    gradient: "from-violet-500/10 to-fuchsia-500/10",
  },
  {
    title: "Powerful tools, designed for the advanced trader.",
    description:
      "Powerful analytical tools with the safety and security of Coinbase deliver the ultimate trading experience. Tap into sophisticated charting capabilities, real-time order books, and deep liquidity across hundreds of markets.",
    cta: "Start trading",
    href: "#",
    gradient: "from-blue-500/10 to-cyan-500/10",
  },
  {
    badge: "COINBASE ONE",
    title: "Zero trading fees, more rewards.",
    description:
      "Get more out of crypto with one membership: zero trading fees, boosted rewards, priority support, and more.",
    cta: "Claim free trial",
    href: "#",
    gradient: "from-[#0052FF]/10 to-indigo-500/10",
  },
  {
    badge: "BASE APP",
    title: "Countless ways to earn crypto with the Base App.",
    description:
      "An everything app to trade, create, discover, and chat, all in one place.",
    cta: "Learn more",
    href: "#",
    gradient: "from-emerald-500/10 to-teal-500/10",
  },
  {
    badge: "PRIME",
    title: "The financial institution for a digital asset future.",
    description:
      "Coinbase Prime is the first choice for sophisticated investors and institutions that want to invest in digital assets.",
    cta: "Learn more",
    href: "#",
    gradient: "from-gray-500/10 to-slate-500/10",
  },
];

export default function FeatureSections() {
  return (
    <div className="divide-y divide-gray-200">
      {features.map((feature, i) => (
        <section
          key={i}
          className={`bg-gradient-to-br ${feature.gradient} py-16 sm:py-24`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl">
              {feature.badge && (
                <span className="inline-block rounded-full border border-gray-300 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gray-600">
                  {feature.badge}
                </span>
              )}
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                {feature.title}
              </h2>
              <p className="mt-4 text-lg text-gray-600">{feature.description}</p>
              <a
                href={feature.href}
                className="mt-6 inline-flex items-center text-[#0052FF] font-semibold hover:underline"
              >
                {feature.cta}
                <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
