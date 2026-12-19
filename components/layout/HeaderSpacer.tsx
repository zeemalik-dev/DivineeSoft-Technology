"use client";

import { usePathname } from "next/navigation";

export default function HeaderSpacer() {
  const pathname = usePathname();

  const isTransparentRoute = pathname === "/";

  if (isTransparentRoute) {
    return null;
  }

  // Extra room on md+ for the announcement bar above the nav row
  return <div className="h-20 md:h-[116px] w-full" />;
}
