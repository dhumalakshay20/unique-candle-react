import { useCallback, useSyncExternalStore } from "react";

export const useMediaQuery = (query) => useSyncExternalStore(
  useCallback((onChange) => {
    const media = window.matchMedia(query);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [query]),
  () => window.matchMedia(query).matches,
);
