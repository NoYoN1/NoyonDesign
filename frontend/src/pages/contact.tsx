// pages/contact.tsx
import { motion } from "framer-motion";
import { Facebook, Mail, MapPin, Phone } from "lucide-react";
import Layout from "@/components/Layout";
import { fadeUp, PageHero, stagger } from "@/components/Section";
import { site, telHref } from "@/lib/site";

export default function Contact() {
  const items = [
    {
      icon: <Phone className="h-5 w-5" />,
      label: "Утас",
      content: site.phones.map((p) => (
        <a key={p} href={telHref(p)} className="block hover:text-brand-pink">
          {p}
        </a>
      )),
    },
    {
      icon: <Mail className="h-5 w-5" />,
      label: "И-мэйл",
      content: (
        <a href={`mailto:${site.email}`} className="break-all hover:text-brand-pink">
          {site.email}
        </a>
      ),
    },
    { icon: <MapPin className="h-5 w-5" />, label: "Хаяг", content: site.address },
    {
      icon: <Facebook className="h-5 w-5" />,
      label: "Facebook",
      content: (
        <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-brand-pink">
          facebook.com/noyonungu
        </a>
      ),
    },
  ];

  return (
    <Layout title="Холбоо барих" description="Ноён Дизайнтай холбогдох утас, и-мэйл, хаяг.">
      <PageHero eyebrow="Холбоо барих" title="Төслөө" accent="хамтдаа эхлүүлье">
        Төслийн санаа, үнийн санал эсвэл мэргэжлийн зөвлөгөө авахыг хүсвэл доорх сувгаар холбогдоно уу.
      </PageHero>

      <section className="pb-24">
        <div className="container grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <motion.ul initial="hidden" animate="visible" variants={stagger} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {items.map((item) => (
              <motion.li key={item.label} variants={fadeUp} className="card flex gap-4 p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-gradient text-white">
                  {item.icon}
                </span>
                <div>
                  <p className="text-sm text-gray-500">{item.label}</p>
                  <div className="mt-1 font-semibold text-white">{item.content}</div>
                </div>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="card min-h-[420px] overflow-hidden p-2"
          >
            <iframe
              title="Ноён Дизайны байршил"
              src={site.mapEmbed}
              className="h-full min-h-[400px] w-full rounded-xl grayscale-[30%]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
