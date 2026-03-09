const exploreCards = [
  {
    title: "Explore more crypto",
    description:
      "Browse real-time prices, charts, and daily movers for thousands of cryptocurrencies, all in one place.",
    href: "#",
  },
  {
    title: "Learn the basics",
    description:
      "Explore beginner guides, practical tutorials, and market updates on Bitcoin, Ethereum and more.",
    href: "#",
  },
];

export default function ExploreMore() {
  return (
    <section className="border-t border-gray-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2">
          {exploreCards.map((card, i) => (
            <a
              key={i}
              href={card.href}
              className="group rounded-2xl border border-gray-200 bg-white p-8 transition hover:border-[#0052FF]/30 hover:shadow-lg"
            >
              <h3 className="text-xl font-semibold text-gray-900 group-hover:text-[#0052FF]">
                {card.title}
              </h3>
              <p className="mt-2 text-gray-600">{card.description}</p>
              <span className="mt-4 inline-flex items-center text-[#0052FF] font-medium">
                Learn more
                <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
