"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PropsWithChildren } from "react";

interface NavItemProps {
  href: string;
}

export default function NavItem({
  children,
  href,
}: PropsWithChildren<NavItemProps>) {
  const pathname = usePathname();
  const isSelected = pathname === href;

  return (
    <li>
      <Link
        className={`px-2 py-1 rounded-lg ${isSelected ? "bg-neutral-700" : "hover:bg-neutral-700"}`}
        href={href}
      >
        {children}
      </Link>
    </li>
  );
}
