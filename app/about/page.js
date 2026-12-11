import { cafe } from "@/Data";

export const metadata = { title: "درباره ما | LARUCHE" };

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-2xl space-y-4 rounded-3xl border border-line bg-surface p-8">
      <h1 className="text-2xl font-black text-coffee">درباره‌ی {cafe.name}</h1>
      <p className="leading-8">{cafe.about}</p>
    </section>
  );
}
