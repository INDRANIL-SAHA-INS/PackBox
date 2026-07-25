interface SectionHeaderProps {
  title: string;
  actionText?: string;
  actionHref?: string;
}

export default function SectionHeader({
  title,
  actionText = "See more",
  actionHref = "#",
}: SectionHeaderProps) {
  return (
    <section
      className="mt-16 mb-8 flex justify-between items-center"
      data-purpose="section-header"
    >
      <h2 className="text-2xl font-bold text-[#1B3C29]">{title}</h2>
      <a
        className="text-[#C28E4A] font-semibold text-sm flex items-center gap-1 hover:underline"
        href={actionHref}
      >
        {actionText}
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M17 8l4 4m0 0l-4 4m4-4H3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          ></path>
        </svg>
      </a>
    </section>
  );
}
