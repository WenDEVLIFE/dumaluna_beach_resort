"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavigationItem = {
  label: string;
  href: string;
};

export function PrimaryNav({ items, mobile = false }: { items: NavigationItem[]; mobile?: boolean }) {
  const pathname = usePathname();

  return (
    <>
      {items.map((item) => {
        const isCurrent = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

        return (
          <Link key={item.href} href={item.href} aria-current={isCurrent ? "page" : undefined}>
            {item.label}
          </Link>
        );
      })}
      {mobile && (
        <Link className="button button--primary" href="/reservations">
          Plan your stay
        </Link>
      )}
    </>
  );
}
