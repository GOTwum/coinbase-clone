"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

const COINBASE_BLUE = "#2B6CFF";

// Smooth upward-trending portfolio chart data (~1W style)
const CHART_DATA = [
  { x: 0, y: 58 }, { x: 1, y: 56 }, { x: 2, y: 52 }, { x: 3, y: 50 }, { x: 4, y: 48 },
  { x: 5, y: 46 }, { x: 6, y: 44 }, { x: 7, y: 42 }, { x: 8, y: 40 }, { x: 9, y: 38 },
  { x: 10, y: 36 }, { x: 11, y: 32 }, { x: 12, y: 28 }, { x: 13, y: 24 }, { x: 14, y: 22 },
  { x: 15, y: 20 }, { x: 16, y: 16 }, { x: 17, y: 12 }, { x: 18, y: 8 }, { x: 19, y: 5 },
  { x: 20, y: 4 },
];

const ASSET_ROWS = [
  { name: "Crypto", value: "$14,186.12", positive: false, icon: "crypto" },
  { name: "Stocks", value: "$8,133.98", positive: false, icon: "stocks" },
  { name: "Derivatives", value: "+$148.84", positive: true, icon: "derivatives" },
  { name: "Predictions", value: "+$42.69", positive: true, icon: "predictions" },
  { name: "Cash", value: "$8,172.50", positive: false, icon: "cash" },
];

function AssetIcon({ type }) {
  const base = "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-200/90";
  const iconClass = "h-4 w-4 text-gray-600";
  switch (type) {
    case "crypto":
      return (
        <div className={base}>
          <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 6v3M12 15v3M9 9l3 3 3-3M9 15l3-3 3 3" />
          </svg>
        </div>
      );
    case "stocks":
      return (
        <div className={base}>
          <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <polyline points="22 6 13.5 14.5 8.5 9.5 2 16" />
            <polyline points="16 6 22 6 22 12" />
          </svg>
        </div>
      );
    case "derivatives":
      return (
        <div className={base}>
          <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M7 17l9.2-9.2M17 17V7H7" />
          </svg>
        </div>
      );
    case "predictions":
      return (
        <div className={base}>
          <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="2" />
          </svg>
        </div>
      );
    case "cash":
      return (
        <div className={base}>
          <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="12" y1="1" x2="12" y2="23" />
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
        </div>
      );
    default:
      return <div className={base} />;
  }
}

function PortfolioChartLastDot(props) {
  const { cx, cy, index } = props;
  if (index !== CHART_DATA.length - 1) return null;
  return (
    <g>
      <defs>
        <filter id="hero-chart-point-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle cx={cx} cy={cy} r="8" fill={COINBASE_BLUE} fillOpacity={0.2} filter="url(#hero-chart-point-glow)" />
      <circle cx={cx} cy={cy} r="3" fill={COINBASE_BLUE} stroke="white" strokeWidth={1.5} />
    </g>
  );
}

export default function Hero() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="order-1">
          {/* Blue gradient container: top lighter → middle → bottom deep navy */}
          <div
            className="mx-auto flex w-full max-w-[460px] justify-center rounded-[48px] p-6 sm:p-8 lg:mx-0 lg:p-10"
            style={{
              background: "linear-gradient(180deg, #0B1F66 0%, #1F4DE3 50%, #2B6CFF 100%)",
              boxShadow: "0 20px 50px rgba(11, 31, 102, 0.4), 0 8px 24px rgba(0, 0, 0, 0.25)",
            }}
          >
            {/* Glass / frosted border layer inside the blue container */}
            <div
              className="relative flex w-full max-w-[320px] justify-center rounded-[44px] p-2"
              style={{
                border: "1px solid rgba(255,255,255,0.25)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.15)",
                backdropFilter: "blur(8px)",
                background: "rgba(255,255,255,0.06)",
              }}
            >
              <div className="w-full rounded-[40px] overflow-hidden">
                {/* Floating portfolio card */}
                <div
                  className="w-full max-w-[290px] mx-auto rounded-[28px] bg-white p-5"
                  style={{
                    boxShadow: "0 25px 60px rgba(0,0,0,0.35), 0 10px 25px rgba(0,0,0,0.2)",
                  }}
                >
                  <p className="text-sm font-medium text-gray-500">Portfolio balance</p>
                  <p className="mt-1 text-3xl font-bold tracking-tight text-gray-900">$33,683.80</p>
                  <p className="mt-2 text-sm font-semibold text-green-600">+4.12% this week</p>

                  {/* Portfolio chart — Coinbase-style smooth line, gradient fill, active point, guide line */}
                  <div className="mt-5 h-24 w-full rounded-2xl bg-gradient-to-b from-[#EEF4FF] to-white px-3 py-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={CHART_DATA}
                        margin={{ top: 6, right: 6, left: 6, bottom: 6 }}
                      >
                        <defs>
                          <linearGradient id="heroAreaGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={COINBASE_BLUE} stopOpacity={0.28} />
                            <stop offset="60%" stopColor={COINBASE_BLUE} stopOpacity={0.08} />
                            <stop offset="100%" stopColor={COINBASE_BLUE} stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid
                          strokeDasharray="3 5"
                          stroke="rgba(43, 108, 255, 0.12)"
                          horizontal={true}
                          vertical={false}
                        />
                        <XAxis dataKey="x" hide domain={["dataMin", "dataMax"]} />
                        <YAxis hide domain={["dataMin - 4", "dataMax + 4"]} />
                        <ReferenceLine
                          x={CHART_DATA[CHART_DATA.length - 1].x}
                          stroke="rgba(43, 108, 255, 0.35)"
                          strokeDasharray="4 4"
                          strokeWidth={1}
                        />
                        <Area
                          type="monotone"
                          dataKey="y"
                          stroke={COINBASE_BLUE}
                          strokeWidth={2.5}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="url(#heroAreaGradient)"
                          dot={(props) => (props.index === CHART_DATA.length - 1 ? <PortfolioChartLastDot key={props.index} {...props} /> : null)}
                          activeDot={false}
                          isAnimationActive={true}
                          animationDuration={800}
                          animationEasing="ease-out"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="mt-4 grid grid-cols-6 gap-1 text-center text-[11px] font-semibold text-gray-500">
                    <span className="rounded-full bg-[#EFF4FF] py-1 text-[#0052FF]">1H</span>
                    <span className="py-1">1D</span>
                    <span className="py-1">1W</span>
                    <span className="py-1">1M</span>
                    <span className="py-1">1Y</span>
                    <span className="py-1">All</span>
                  </div>

                  {/* Portfolio asset list: icon + name + value, even spacing */}
                  <div className="mt-5 flex flex-col gap-3">
                    {ASSET_ROWS.map((row) => (
                      <div
                        key={row.name}
                        className="flex items-center justify-between gap-3"
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <AssetIcon type={row.icon} />
                          <span className="text-sm font-medium text-gray-700 truncate">{row.name}</span>
                        </div>
                        <span
                          className={`shrink-0 text-sm font-semibold tabular-nums ${
                            row.positive ? "text-green-600" : "text-gray-900"
                          }`}
                        >
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="order-2 text-left">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            The future of finance is here.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-gray-600 sm:text-xl">
            Trade crypto and more on a platform you can trust.
          </p>

          <form className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="email"
              placeholder="Email address"
              className="h-12 flex-1 rounded-full border border-gray-300 px-5 text-base text-gray-900 outline-none transition focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/20"
            />
            <button
              type="submit"
              className="h-12 rounded-full bg-[#0052FF] px-8 text-base font-semibold text-white transition hover:bg-[#0041CC]"
            >
              Sign up
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
