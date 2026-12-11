import Link from "next/link";
import MenuBrowser from "@/components/MenuBrowser";
import { cafe, categories, products } from "@/Data";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="py-8 text-center flex justify-center items-center flex-col">
        <h1 className="text-4xl font-black text-coffee md:text-5xl">{cafe.name}</h1>
        <p className="mt-3 opacity-80 font-bold">{cafe.tagline}</p>
        <Link href="/menu" className="hex mt-6 inline-grid h-24 w-24 place-items-center bg-honey text-[16px] font-bold text-ink transition hover:scale-110">همه‌ی منو</Link>
      </section>
      <MenuBrowser products={products} categories={categories} />
    </div>
  );
}
