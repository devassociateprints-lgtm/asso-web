"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import * as amplitude from "@amplitude/unified";

export function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    amplitude.track(`Viewed Page - ${pathname}`);
  }, [pathname]);

  return null;
}
