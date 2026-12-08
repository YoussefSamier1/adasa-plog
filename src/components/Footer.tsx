import { Link } from "react-router-dom";
import posts from "../data/posts.json";
import type { Post } from "../types";

const categories = Array.from(new Set((posts.posts as Post[]).map((post) => post.category))).slice(0, 4);

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#080808]">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-14 sm:px-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.9fr_1.1fr]">
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full border border-brand/70 text-xl text-brand">◉</span>
            <span className="text-2xl font-extrabold">عدسة</span>
          </Link>
          <p className="mt-4 max-w-md leading-7 text-white/55">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معك أسرار المحترفين وأفكاراً عملية تلهمك لرؤية العالم بطريقة مختلفة.
          </p>
        </div>
        <div>
          <h4 className="mb-4 font-extrabold">استكشف</h4>
          <ul className="space-y-3 text-white/55">
            <li><Link className="transition hover:text-brand" to="/">الرئيسية</Link></li>
            <li><Link className="transition hover:text-brand" to="/blog">جميع المقالات</Link></li>
            <li><Link className="transition hover:text-brand" to="/about">من نحن</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-extrabold">التصنيفات</h4>
          <ul className="space-y-3 text-white/55">
            {categories.map((category) => (
              <li key={category}><Link className="transition hover:text-brand" to={`/blog?category=${encodeURIComponent(category)}`}>{category}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-extrabold">ابقَ على اطلاع</h4>
          <p className="mb-4 leading-7 text-white/55">اشترك للحصول على أحدث المقالات والتحديثات.</p>
          <Link to="/blog" className="inline-flex rounded-full border border-brand/40 px-5 py-2.5 text-sm font-bold text-brand transition hover:bg-brand hover:text-white">اقرأ أحدث المقالات</Link>
        </div>
      </div>
      <div className="border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 عدسة. جميع الحقوق محفوظة.</p>
          <p>صُنع بشغف لعشاق التصوير</p>
        </div>
      </div>
    </footer>
  );
}