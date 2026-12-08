import { Link, NavLink } from "react-router-dom";

const links = [
  { name: "الرئيسية", path: "/" },
  { name: "المدونة", path: "/blog" },
  { name: "من نحن", path: "/about" }
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.09] bg-[#0b0b0b]/95 backdrop-blur-xl">
      <nav aria-label="التنقل الرئيسي" className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="عدسة - الرئيسية">
          <span className="grid h-12 w-12 place-items-center" aria-hidden="true">
            <svg viewBox="0 0 48 48" className="h-full w-full" fill="none">
              <circle cx="24" cy="24" r="21" stroke="#f97316" strokeWidth="1.5" />
              <circle cx="24" cy="24" r="17" stroke="#f97316" strokeOpacity=".45" />
              <g fill="#f97316">
                <path d="M24 8 31 16 26 23 21 20Z" />
                <path d="M24 8 31 16 26 23 21 20Z" transform="rotate(60 24 24)" opacity=".8" />
                <path d="M24 8 31 16 26 23 21 20Z" transform="rotate(120 24 24)" opacity=".65" />
                <path d="M24 8 31 16 26 23 21 20Z" transform="rotate(180 24 24)" opacity=".8" />
                <path d="M24 8 31 16 26 23 21 20Z" transform="rotate(240 24 24)" opacity=".65" />
                <path d="M24 8 31 16 26 23 21 20Z" transform="rotate(300 24 24)" opacity=".8" />
              </g>
              <circle cx="24" cy="24" r="4" fill="#0b0b0b" stroke="#f97316" strokeWidth="1.5" />
            </svg>
          </span>
          <span className="text-right">
            <span className="block text-2xl font-black leading-none">عدسة</span>
            <span className="mt-1 block text-xs text-brand/80">عالم التصوير الفوتوغرافي</span>
          </span>
        </Link>

        <ul className="flex items-center gap-0.5 rounded-full border border-white/[0.08] bg-white/[0.035] p-1 sm:gap-1">
          {links.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-full px-3 py-2.5 text-xs font-bold transition sm:px-5 sm:text-sm ${
                    isActive ? "bg-brand text-white" : "text-white/65 hover:text-white"
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-4">
          <Link to="/blog" aria-label="ابحث في المقالات" className="hidden text-2xl leading-none text-white/55 transition hover:text-brand sm:block">⌕</Link>
          <Link to="/blog" className="rounded-full bg-brand px-5 py-3 text-sm font-extrabold text-white transition hover:bg-orange-500 sm:px-7">
            ابدأ القراءة
          </Link>
        </div>
      </nav>
    </header>
  );
}