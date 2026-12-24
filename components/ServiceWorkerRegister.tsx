"use client";

import { useEffect } from "react";
import { asset } from "@/lib/asset";

export function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
    const swUrl = asset("/sw.js");
    const register = () => {
      navigator.serviceWorker.register(swUrl).catch(() => {
        // Ignore registration failures in private browsing or restricted contexts.
      });
    };
    if (document.readyState === "complete") {
      register();
    } else {
      window.addEventListener("load", register, { once: true });
      return () => window.removeEventListener("load", register);
    }
  }, []);

  return null;
}
