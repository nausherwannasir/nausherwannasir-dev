"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import { ScrollWaveform } from "@/components/layout/ScrollWaveform";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="band-pink fixed inset-x-0 top-0 z-50">
        <div className="shell flex items-center gap-8 py-3.5">
          <Link
            href="/"
            className="wordmark shrink-0 text-2xl text-ink sm:text-[1.75rem]"
          >
            nash.
          </Link>

          <ScrollWaveform />

          <nav className="ml-auto hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-ink underline decoration-1 underline-offset-[6px] transition-opacity hover:opacity-70"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="ml-auto text-ink transition-opacity hover:opacity-70 md:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="band-pink fixed inset-0 z-[60] md:hidden"
          >
            <div className="shell flex items-center justify-between py-3.5">
              <span className="wordmark text-2xl text-ink">nash.</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="text-ink"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="shell mt-14 flex flex-col gap-5">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="wordmark block text-4xl text-ink underline decoration-2 underline-offset-8"
                  >
                    {item.label.toLowerCase()}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="shell absolute bottom-10 left-0 right-0">
              <a
                href={`mailto:${site.email}`}
                className="text-sm text-ink underline decoration-1 underline-offset-4"
              >
                {site.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
