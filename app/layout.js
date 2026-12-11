import { Vazirmatn } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import FloatingNav from "@/components/FloatingNav";

const vazir = Vazirmatn({ subsets: ["arabic", "latin"], variable: "--font-vazir" });

export const metadata = { title: "LARUCHE | منوی کافه", description: "منوی دیجیتال کافه لاروش" };

// جلوگیری از پرش تم هنگام بارگذاری
const themeScript = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <div className="hex-bg" />
        <Header />
        <main className="mx-auto max-w-6xl px-4 pb-28 pt-6 md:pb-12">{children}</main>
        <FloatingNav />
      </body>
    </html>
  );
}
