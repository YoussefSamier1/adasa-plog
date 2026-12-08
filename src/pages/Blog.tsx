import { useMemo, useState } from "react";
import { useNavigate, useSearchParams, useParams } from "react-router-dom";
import posts from "../data/posts.json";
import type { Post } from "../types";
import PostCard from "../components/PostCard";

const POSTS = posts.posts as Post[];
const POSTS_PER_PAGE = 6;

export default function Blog() {
  const { category: categoryParam } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const search = searchParams.get("q") || "";
  const [view, setView] = useState<"grid" | "list">("grid");

  const selectedCategory = categoryParam || searchParams.get("category") || "الكل";
  const requestedPage = Number(searchParams.get("page") || 1);
  const currentPage = Number.isFinite(requestedPage) ? requestedPage : 1;

  const categories = useMemo(
    () => ["الكل", ...Array.from(new Set(POSTS.map((post) => post.category)))],
    []
  );

  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === "الكل" || post.category === selectedCategory;

      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        post.author.name.toLowerCase().includes(query) ||
        post.tags.some((tag) => tag.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(Math.max(currentPage, 1), totalPages);

  const visiblePosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  const updateParams = (category: string, page: number, query = search, replace = false) => {
    const params = new URLSearchParams();
    if (category !== "الكل") params.set("category", category);
    if (page > 1) params.set("page", String(page));
    if (query.trim()) params.set("q", query.trim());
    // العودة لمسار موحد حتى يمكن تغيير التصنيف بعد فتح رابط تصنيف مباشر.
    const queryString = params.toString();
    navigate(`/blog${queryString ? `?${queryString}` : ""}`, { replace });
  };

  return (
    <section className="pb-20">
      <div className="photo-grid-background relative isolate flex min-h-[400px] items-center justify-center overflow-hidden border-b border-white/[0.06] px-5 py-16">
        <div className="hero-glow absolute inset-x-0 bottom-[-8rem] -z-10 mx-auto h-[28rem] max-w-5xl" />
        <div className="max-w-4xl -translate-y-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/[0.08] px-5 py-2.5 text-sm font-bold text-brand">
            <span aria-hidden="true">▤</span> مدونتنا
          </span>
          <h1 className="mt-6 text-4xl font-black leading-tight sm:text-5xl">
            استكشف <span className="text-brand">مقالاتنا</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/60">
            اكتشف الدروس والرؤى وأفضل الممارسات لتطوير مهاراتك في التصوير.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 border-b border-white/[0.08] py-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full shrink-0 lg:max-w-[365px]">
            <input
              type="search"
              value={search}
              onChange={(event) => {
                updateParams(selectedCategory, 1, event.target.value, true);
              }}
              aria-label="ابحث في المقالات"
              placeholder="ابحث في المقالات..."
              className="w-full rounded-2xl border border-white/[0.09] bg-[#151515] px-5 py-4 pr-12 text-white placeholder:text-white/35 outline-none transition focus:border-brand"
            />
            <span aria-hidden="true" className="absolute right-5 top-1/2 -translate-y-1/2 text-2xl leading-none text-white/45">⌕</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => updateParams(category, 1)}
                aria-pressed={selectedCategory === category}
                className={`rounded-2xl border px-4 py-3 text-sm font-bold transition ${
                  selectedCategory === category
                    ? "border-brand bg-brand text-white"
                    : "border-white/[0.09] bg-[#151515] text-white/65 hover:border-white/25 hover:text-white"
                }`}
              >
                {category === "الكل" ? "جميع المقالات" : category}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6 mt-7 flex items-center justify-between text-sm text-white/55">
          <p>عرض <span className="font-bold text-white">{filteredPosts.length}</span> مقالات</p>
          <div className="flex items-center gap-1 rounded-xl border border-white/[0.08] bg-[#151515] p-1">
            <button type="button" onClick={() => setView("grid")} aria-label="عرض شبكي" aria-pressed={view === "grid"} className={`grid h-9 w-9 place-items-center rounded-lg text-lg ${view === "grid" ? "bg-brand text-white" : "text-white/55 hover:text-white"}`}>▦</button>
            <button type="button" onClick={() => setView("list")} aria-label="عرض قائمة" aria-pressed={view === "list"} className={`grid h-9 w-9 place-items-center rounded-lg text-lg ${view === "list" ? "bg-brand text-white" : "text-white/55 hover:text-white"}`}>☷</button>
          </div>
        </div>

      {visiblePosts.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-card p-12 text-center">
          <p className="text-xl font-bold">لا توجد نتائج مطابقة</p>
          <p className="mt-2 text-white/60">جرّب كلمة بحث مختلفة أو اختر تصنيفًا آخر.</p>
        </div>
      ) : (
        <div
          className={
            view === "grid"
              ? "grid gap-6 sm:grid-cols-2"
              : "flex flex-col gap-6"
          }
        >
          {visiblePosts.map((post) => (
            <PostCard key={post.id} post={post} view={view} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav className="mt-12 flex flex-wrap items-center justify-center gap-2" aria-label="التنقل بين صفحات المقالات">
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => updateParams(selectedCategory, safePage - 1)}
            className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-bold transition hover:border-brand disabled:cursor-not-allowed disabled:opacity-35"
          >
            السابق
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button
              key={page}
              type="button"
              aria-current={page === safePage ? "page" : undefined}
              onClick={() => updateParams(selectedCategory, page)}
              className={`h-10 w-10 rounded-full text-sm font-bold transition ${
                page === safePage
                  ? "bg-brand text-white"
                  : "border border-white/15 text-white/75 hover:border-brand"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            disabled={safePage === totalPages}
            onClick={() => updateParams(selectedCategory, safePage + 1)}
            className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-bold transition hover:border-brand disabled:cursor-not-allowed disabled:opacity-35"
          >
            التالي
          </button>
          <p className="w-full pt-2 text-center text-sm text-white/45">صفحة {safePage} من {totalPages}</p>
        </nav>
      )}
      </div>
    </section>
  );
}