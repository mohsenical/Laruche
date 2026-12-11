import Link from "next/link";
import { notFound } from "next/navigation";
import Stars from "@/components/Stars";
import { formatPrice } from "@/components/ProductCard";
import { products } from "@/Data";

export const generateStaticParams = () => products.map((p) => ({ id: p.id }));

export default function ProductPage({ params }) {
  const product = products.find((p) => p.id === params.id);
  if (!product) notFound();

  return (
    <article className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-line bg-surface">
      <img src={product.image} alt={product.name} className="h-85 w-full object-cover" />
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-black">{product.name}</h1>
          <Stars rating={product.rating} />
        </div>
        <p className="leading-8 opacity-85">{product.details}</p>
        <div>
          <h2 className="mb-2 font-bold text-coffee">مواد تشکیل‌دهنده</h2>
          <ul className="flex flex-wrap gap-2">
            {product.ingredients.map((i) => <li key={i} className="rounded-full bg-line px-3 py-1 text-sm">{i}</li>)}
          </ul>
        </div>
        <div className="flex items-center justify-between pt-2">
          <span className="hex bg-honey px-6 py-3 font-bold text-ink">{formatPrice(product.price)}</span>
          <Link href="/menu" className="text-coffee hover:text-honey"> بازگشت به منو</Link>
        </div>
      </div>
    </article>
  );
}
