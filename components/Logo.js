import Link from "next/link";
import { FaCoffee } from "react-icons/fa";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-black tracking-widest text-coffee">
      <span className="hex grid h-10 w-10 place-items-center bg-honey text-ink text-[20px]"><FaCoffee size={20} /></span>
      LARUCHE
    </Link>
  );
}
