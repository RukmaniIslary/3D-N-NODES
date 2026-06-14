"use client";

import { useEffect, useState } from "react";

/** Returns true only after the component has mounted on the client.
 *  Use to guard rendering of persisted (localStorage) state and avoid
 *  hydration mismatches. */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
