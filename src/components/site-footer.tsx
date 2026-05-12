import Image from "next/image";
import Link from "next/link";
import { ShopLink } from "@/components/shop-link";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Image
            src="/brand/logos/carbinx-wordmark-white.png"
            alt="CarbinX"
            width={140}
            height={28}
            className="h-7 w-auto"
          />
          <p className="mt-4 max-w-sm text-sm text-paper/70">
            CarbinX is an OEM of carbon abatement and energy savings appliances.
            We capture CO₂ at the source on commercial and residential boilers and
            convert it into useful carbonate materials.
          </p>
        </div>
        <div>
          <h4 className="font-display text-sm uppercase tracking-widest text-paper/60">
            Product
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/technology" className="hover:text-brand-soft">Technology</Link></li>
            <li><Link href="/specs" className="hover:text-brand-soft">Specs</Link></li>
            <li><Link href="/impact" className="hover:text-brand-soft">Impact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm uppercase tracking-widest text-paper/60">
            Company
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-brand-soft">About</Link></li>
            <li><Link href="/contact" className="hover:text-brand-soft">Contact</Link></li>
            <li><Link href="/investors" className="hover:text-brand-soft">Investors</Link></li>
            <li><ShopLink className="hover:text-brand-soft">Captured-carbon products</ShopLink></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-6 py-6 text-xs text-paper/50 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} CleanO2 Carbon Capture Technologies Inc. All rights reserved.</p>
          <p>CarbinX™ is a trademark of CleanO2 Carbon Capture Technologies Inc.</p>
        </div>
      </div>
    </footer>
  );
}
