interface CartBadgeProps {
  count?: number;
}

export default function CartBadge({ count = 0 }: CartBadgeProps) {
  return (
    <div className="relative bg-white p-2 rounded-full cursor-pointer hover:bg-gray-100 transition-colors">
      <svg
        className="h-5 w-5 text-gray-700"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        ></path>
      </svg>
      <span className="absolute -top-1 -right-1 bg-brand-terracotta text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
        {count}
      </span>
    </div>
  );
}
