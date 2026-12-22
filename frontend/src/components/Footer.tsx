// components/Footer.tsx
import Link from "next/link";
import { Facebook, Mail, MapPin, Phone } from "lucide-react";
import { navLinks, services, site, telHref } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.06] bg-ink-950">
      <div className="absolute inset-x-0 top-0 h-px bg-brand-gradient opacity-40" aria-hidden />
      <div className="container py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div className="space-y-5">
            <Link href="/" className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-white">
                <img src="/images/nd.png" alt="" width={44} height={44} className="h-10 w-10 object-contain" />
              </span>
              <span className="font-display text-xl font-bold text-white">
                НОЁН <span className="text-gradient">ДИЗАЙН</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-gray-400">
              Брэндийн өнгө төрхийг санаанаас бодит бүтээл хүртэл хэрэгжүүлдэг дизайн, үйлдвэрлэлийн баг.
            </p>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-grid h-10 w-10 place-items-center rounded-full border border-white/10 text-gray-300 transition hover:border-brand-pink hover:bg-brand-pink hover:text-white"
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Цэс</h4>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className="text-gray-400 transition-colors hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Үйлчилгээ</h4>
            <ul className="space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={`/services#${s.id}`} className="text-gray-400 transition-colors hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Холбоо барих</h4>
            <ul className="space-y-3.5 text-sm text-gray-400">
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-pink" />
                <span>
                  {site.phones.map((p, i) => (
                    <span key={p}>
                      {i > 0 && ", "}
                      <a href={telHref(p)} className="hover:text-white">
                        {p}
                      </a>
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-pink" />
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-pink" />
                <span>{site.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-8 text-xs text-gray-500 sm:flex-row">
          <p>© {year} Ноён Дизайн. Бүх эрх хуулиар хамгаалагдсан.</p>
          <p>Дизайн · Хэвлэл · Гэрэлт хаяг</p>
        </div>
      </div>
    </footer>
  );
}
