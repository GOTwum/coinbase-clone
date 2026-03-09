"use client";

import Image from "next/image";
import { useState } from "react";

const navLinks = [
  { label: "Products", href: "#" },
  { label: "Individuals", href: "#" },
  { label: "Businesses", href: "#" },
  { label: "Developers", href: "#" },
  { label: "Company", href: "#" },
  { label: "Learn", href: "#" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo — Coinbase logo SVG, left-aligned */}
        <a href="#" className="flex shrink-0 items-center">
          <Image
            src="/assets/coinbase/coinbase.com-5.svg"
            alt="Coinbase"
            width={120}
            height={32}
            priority
            className="h-8 w-auto object-contain object-left"
          />
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition hover:text-gray-900"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA buttons + hexagon avatar example */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#"
            className="rounded-full px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
          >
            Sign in
          </a>
          <a
            href="#"
            className="rounded-full bg-[#0052FF] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#0041CC]"
          >
            Get started
          </a>
          {/* Example: avatar clipped to hexagon using global clipPath (Coinbase-style) */}
          <a href="#" className="relative flex shrink-0" aria-label="Account">
            <img
              src="https://i.pravatar.cc/80?img=12"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 object-cover"
              style={{ clipPath: "url(#cds-hexagon-avatar-clipper)" }}
            />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="rounded-lg p-2 text-gray-600 lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-4 flex flex-col gap-2 border-t border-gray-200 pt-4">
              <a href="#" className="rounded-full border border-gray-300 py-2.5 text-center font-medium">
                Sign in
              </a>
              <a href="#" className="rounded-full bg-[#0052FF] py-2.5 text-center font-medium text-white">
                Get started
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
