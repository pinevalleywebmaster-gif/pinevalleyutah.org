"use client";

import { usePathname } from "next/navigation";

export function HomeOnly({ children }) {
  const pathname = usePathname();

  if (pathname !== "/") return null;

  return children;
}
