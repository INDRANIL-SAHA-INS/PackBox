interface SearchBarProps {
  className?: string;
}

export default function SearchBar({ className = "w-64 md:w-80" }: SearchBarProps) {
  return (
    <div className={`relative ${className}`}>
      <input
        className="w-full py-2 px-5 pr-10 rounded-full border-none focus:ring-2 focus:ring-[#964B00] text-sm bg-white text-gray-700 placeholder-gray-400 outline-none shadow-sm"
        placeholder="Search for Nuts, Spices, Oils..."
        type="text"
      />
      <svg
        className="h-4 w-4 absolute right-4 top-3 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        ></path>
      </svg>
    </div>
  );
}

