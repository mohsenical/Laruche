import { FaStar } from "react-icons/fa";

export default function Stars({ rating }) {
  return (
    <div className="flex gap-0.5" aria-label={`امتیاز ${rating} از ۵`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <FaStar key={n} size={14} className={n <= rating ? "text-honey" : "text-line"} />
      ))}
    </div>
  );
}
