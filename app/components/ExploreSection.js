const cryptos = [
  { name: "Bitcoin", symbol: "BTC", price: "GHS 1,178,240.55", change: "+2.43%" },
  { name: "Ethereum", symbol: "ETH", price: "GHS 42,950.30", change: "+1.84%" },
  { name: "Tether", symbol: "USDT", price: "GHS 15.31", change: "+0.06%" },
  { name: "BNB", symbol: "BNB", price: "GHS 9,860.22", change: "+0.77%" },
  { name: "XRP", symbol: "XRP", price: "GHS 8.94", change: "+5.12%" },
];

export default function ExploreSection() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="max-w-xl text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Explore crypto like Bitcoin, Ethereum, and Dogecoin.
            </h2>
            <p className="mt-5 max-w-xl text-lg text-gray-600">
              Simply and securely buy, sell, and manage hundreds of cryptocurrencies.
            </p>
            <a
              href="#"
              className="mt-8 inline-flex rounded-full bg-gray-900 px-7 py-3 text-sm font-semibold text-white transition hover:bg-black"
            >
              See more assets
            </a>
          </div>

          <div className="rounded-3xl bg-[#111827] p-5 text-white shadow-xl sm:p-6">
            <div className="flex items-center gap-3 border-b border-white/15 pb-4 text-sm font-medium">
              <button className="rounded-full bg-white px-3 py-1 text-[#111827]">Tradable</button>
              <button className="text-white/75 transition hover:text-white">Top gainers</button>
              <button className="text-white/75 transition hover:text-white">New on Coinbase</button>
            </div>

            <div className="mt-4 space-y-2">
              {cryptos.map((crypto) => (
                <a
                  key={crypto.symbol}
                  href="#"
                  className="group flex items-center justify-between rounded-2xl px-3 py-3 transition hover:bg-white/10"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-sm font-bold text-white">
                      {crypto.symbol.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{crypto.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-white">{crypto.price}</p>
                    <p className="text-sm font-semibold text-green-400">{crypto.change}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
