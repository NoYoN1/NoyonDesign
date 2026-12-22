// components/Header.tsx
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks, site, telHref } from "@/lib/site";
import { Button } from "./ui/button";

export default function Header() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation
  useEffect(() => setIsOpen(false), [router.asPath]);

  const solid = isScrolled || isOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid ? "border-b border-white/[0.06] bg-ink-950/80 backdrop-blur-xl" : "border-b border-transparent"
      )}
    >
      <div className={cn("container flex items-center justify-between transition-all", solid ? "h-16" : "h-20")}>
        <Link href="/" className="flex items-center gap-3" aria-label="Ноён Дизайн — нүүр хуудас">
          <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-white">
            <img src="/images/nd.png" alt="" width={40} height={40} className="h-9 w-9 object-contain" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
            НОЁН <span className="text-gradient">ДИЗАЙН</span>
          </span>
        </Link>

        <nav className="hidden lg:block" aria-label="Үндсэн цэс">
          <ul className="flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.03] p-1">
            {navLinks.map((link) => {
              const active = router.pathname === link.path;
              return (
                <li key={link.path} className="relative">
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/10"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <Link
                    href={link.path}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative block rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      active ? "text-white" : "text-gray-400 hover:text-white"
                    )}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href={telHref(site.phones[0])}>
              <Phone className="h-4 w-4" />
              {site.phones[0].replace("+976 ", "")}
            </a>
          </Button>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-gray-200 hover:bg-white/10 lg:hidden"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            aria-label={isOpen ? "Цэс хаах" : "Цэс нээх"}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Гар утасны цэс"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/[0.06] lg:hidden"
          >
            <ul className="container space-y-1 py-4">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      router.pathname === link.path
                        ? "bg-white/10 text-white"
                        : "text-gray-300 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2 sm:hidden">
                <Button asChild className="w-full">
                  <a href={telHref(site.phones[0])}>
                    <Phone className="h-4 w-4" /> Залгах: {site.phones[0]}
                  </a>
                </Button>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
