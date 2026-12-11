import { FaPhoneAlt, FaMapMarkerAlt, FaClock, FaInstagram, FaTelegramPlane } from "react-icons/fa";
import { SiXdadevelopers } from "react-icons/si";
import { cafe } from "@/Data";

export const metadata = { title: "تماس با ما | LARUCHE" };

export default function ContactPage() {
  const items = [
    { Icon: FaPhoneAlt, text: cafe.phone },
    { Icon: FaMapMarkerAlt, text: cafe.address },
    { Icon: FaClock, text: cafe.hours },
    { Icon: FaInstagram, text: "اینستاگرام", href: cafe.instagram },
    { Icon: FaTelegramPlane, text: "تلگرام", href: cafe.telegram },
    { Icon: SiXdadevelopers, text: "توسعه دهنده", href: cafe.dev },
  ];
  return (
    <section className="mx-auto max-w-xl space-y-4">
      <h1 className="text-2xl font-black text-coffee">تماس با ما</h1>
      {items.map(({ Icon, text, href }) => {
        const Tag = href ? "a" : "div";
        return (
          <Tag key={text} href={href} target={href ? "_blank" : undefined} className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition hover:border-honey">
            <span className="hex grid h-11 w-11 place-items-center bg-honey text-ink"><Icon /></span>
            {text}
          </Tag>
        );
      })}
    </section>
  );
}
