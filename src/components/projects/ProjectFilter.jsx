import { cn } from "../../utils/helpers";

export default function ProjectFilter({ categories, active, onChange }) {
  return (
    <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center gap-2 sm:gap-2.5 pb-1 -mx-5 px-5 sm:mx-0 sm:px-0">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={cn(
            "shrink-0 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 border-2 whitespace-nowrap",
            active === cat
              ? "bg-brand-navy text-white border-brand-navy shadow-soft"
              : "bg-white text-brand-navy border-black/10 hover:border-brand-yellow"
          )}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
