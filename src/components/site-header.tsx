import Image from "next/image";
import Link from "next/link";

const nav = [
  { href: "/technology", label: "Technology" },
  { href: "/specs", label: "Specs" },
  { href: "/impact", label: "Impact" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2" aria-label="CarbinX home">
          <Image
            src="/brand/logos/carbinx-wordmark-darkblue.png"
            alt="CarbinX"
            width={120}
            height={24}
            priority
            className="h-6 w-auto"
          />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink/75 transition-colors hover:text-brand"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-brand md:inline-flex"
          >
            Request a quote
          </Link>
        </div>
      </div>
    </header>
  );
}
