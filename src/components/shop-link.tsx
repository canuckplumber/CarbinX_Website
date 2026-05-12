import type { ReactNode } from "react";

const SHOP_URL =
  process.env.NEXT_PUBLIC_SHOP_URL ?? "https://cleano2.ca";

export function ShopLink({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={SHOP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
