import MenuBrowser from "@/components/MenuBrowser";
import { categories, products } from "@/Data";

export const metadata = { title: "منو | LARUCHE" };

export default function MenuPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-black text-coffee">منوی کامل</h1>
      <MenuBrowser products={products} categories={categories} full />
    </div>
  );
}
