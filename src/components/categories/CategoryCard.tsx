import { Category } from "@/types";
import Link from "next/link";

interface CategoryCardProps {
  category?: Category;
  isSeeAll?: boolean;
}

export default function CategoryCard({
  category,
  isSeeAll = false,
}: CategoryCardProps) {
  if (isSeeAll) {
    return (
      <Link
        href="/categories"
        className="bg-[#C28E4A] p-4 md:p-5 rounded-2xl flex flex-col items-center justify-center h-32 cursor-pointer hover:bg-[#B17E3D] transition-all shadow-sm hover:shadow-md hover:scale-[1.02]"
      >
        <div className="bg-white p-2.5 rounded-full mb-1.5 shadow-sm">
          <svg
            className="h-4 w-4 text-[#C28E4A]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14 5l7 7m0 0l-7 7m7-7H3"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
            ></path>
          </svg>
        </div>
        <span className="text-white font-bold text-xs">See all</span>
      </Link>
    );
  }

  if (!category) return null;

  return (
    <Link
      href={`/categories?selected=${category.id}`}
      className="bg-[#F5F1E8] p-4 md:p-5 rounded-2xl flex flex-col justify-between h-32 relative cursor-pointer hover:shadow-md transition-all hover:scale-[1.02] overflow-hidden group"
    >
      <div className="z-10 max-w-[60%]">
        <h3 className="font-bold text-gray-800 text-base md:text-lg leading-tight">
          {category.title}
        </h3>
        <p className="text-xs text-gray-500 mt-1 font-normal">{category.subtext}</p>
      </div>
      <img
        alt={category.title}
        className="absolute right-1 bottom-1 w-24 h-24 md:w-26 md:h-26 object-contain pointer-events-none transition-transform duration-300 group-hover:scale-105"
        src={category.imageUrl}
      />
    </Link>
  );
}

