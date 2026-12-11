"use client";
import { useMemo, useState } from "react";
import { FaCoffee, FaGlassWhiskey, FaUtensils, FaSearch, FaThList } from "react-icons/fa";
import ProductCard from "./ProductCard";

const icons = { coffee: FaCoffee, cold: FaGlassWhiskey, food: FaUtensils };

export default function MenuBrowser({ products, categories, full = false }) {
  const [cat, setCat] = useState(full ? "all" : categories[0].id);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");

  const list = useMemo(() => {
    let r = products.filter((p) => (cat === "all" || p.category === cat) && p.name.includes(query.trim()));
    if (sort === "cheap") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "expensive") r = [...r].sort((a, b) => b.price - a.price);
    if (sort === "rating") r = [...r].sort((a, b) => b.rating - a.rating);
    return r;
  }, [products, cat, query, sort]);

  const tabs = full ? [{ id: "all", title: "همه", icon: "all" }, ...categories] : categories;

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap justify-center gap-5">
        {tabs.map((t) => {
          const Icon = icons[t.icon] || FaThList;
          const active = cat === t.id;
          return (
            <button key={t.id} onClick={() => setCat(t.id)} className={`hex flex h-24 w-28 flex-col items-center justify-center gap-2 text-[10px] font-bold transition rounded-md ${active ? "bg-honey text-ink" : "bg-line text-coffee hover:bg-honey/60"}`}>
              <Icon size={20} />{t.title}
            </button>
          );
        })}
      </div>

      {full && (
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="flex flex-1 items-center gap-2 rounded-full border border-line bg-surface px-4 py-2">
            <FaSearch className="text-coffee" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="جستجوی محصول..." className="w-full bg-transparent outline-none" />
          </label>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border border-line bg-surface px-4 py-2 outline-none">
            <option value="default">مرتب‌سازی پیش‌فرض</option>
            <option value="cheap">ارزان‌ترین</option>
            <option value="expensive">گران‌ترین</option>
            <option value="rating">بیشترین امتیاز</option>
          </select>
        </div>
      )}

      {list.length ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <p className="py-10 text-center opacity-70">محصولی پیدا نشد.</p>
      )}
    </section>
  );
}
