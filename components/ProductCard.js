import Link from "next/link";
import Stars from "./Stars";

export const formatPrice = (n) => n.toLocaleString("fa-IR") + " تومان";

// همه‌ی کارت‌ها ارتفاع ثابت دارند
export default function ProductCard({ product }) {
  const { id, name, price, rating, description, image } = product;
  return (
    <Link href={`/product/${id}`} className="group flex h-[20rem] flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-1 hover:border-honey hover:shadow-lg">
      <div className=" h-35 sm:h-45 overflow-hidden bg-surface">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-contain object-center transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold">{name}</h3>
          <Stars rating={rating} />
        </div>
        <p className="line-clamp-2 text-sm opacity-75">{description}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="hex bg-honey px-4 py-2 text-sm font-bold text-ink">{formatPrice(price)}</span>
          <span className="text-sm text-coffee">مشاهده بیشتر </span>
        </div>
      </div>
    </Link>
  );
}
