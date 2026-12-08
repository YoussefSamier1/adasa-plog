import { Link } from "react-router-dom";
import posts from "../data/posts.json";
import type { Post } from "../types";
import PostCard from "../components/PostCard";

const POSTS = (posts.posts as Post[]).slice().sort((a, b) => b.date.localeCompare(a.date));
const featured = POSTS.filter((post) => post.featured).slice(0, 3);
const latest = POSTS.filter((post) => !post.featured).slice(0, 3);
const categories = Array.from(new Set(POSTS.map((post) => post.category)));

export default function Home() {
  return (
    <>
      <section className="photo-grid-background relative isolate flex min-h-[620px] items-center justify-center overflow-hidden border-b border-white/[0.06] px-5 py-20 sm:min-h-[700px]">
        <div className="hero-glow absolute inset-x-0 bottom-[-8rem] -z-10 mx-auto h-[32rem] max-w-5xl" />
        <div className="mx-auto w-full max-w-5xl -translate-y-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/35 bg-brand/[0.08] px-5 py-2.5 text-sm font-bold text-white/80">
            <span className="flex gap-1"><i className="h-2 w-2 rounded-full bg-brand" /><i className="h-2 w-2 rounded-full bg-orange-300" /></span>
            مرحباً بك في عدسة
          </span>
          <h1 className="mt-8 text-4xl font-black leading-[1.25] tracking-tight sm:text-5xl md:text-6xl">
            <span className="block">اكتشف <span className="text-brand">فن</span></span>
            <span className="mt-1 block">التصوير الفوتوغرافي</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/60 sm:text-xl">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link to="/blog" className="rounded-full bg-brand px-8 py-4 font-extrabold text-white shadow-lg shadow-brand/20 transition hover:bg-orange-500">
              استكشف المقالات <span aria-hidden="true">←</span>
            </Link>
            <Link to="/about" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-8 py-4 font-bold text-white/80 transition hover:border-brand/50 hover:text-white">
              اعرف المزيد <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 divide-x divide-white/10 border-t border-white/10 pt-7 sm:grid-cols-4">
            <div className="px-3 py-2"><p className="text-2xl font-black text-white">+{POSTS.length}</p><p className="mt-1 text-sm text-white/50">مقالة</p></div>
            <div className="px-3 py-2"><p className="text-2xl font-black text-white">+10ألف</p><p className="mt-1 text-sm text-white/50">قارئ</p></div>
            <div className="px-3 py-2"><p className="text-2xl font-black text-white">{categories.length}</p><p className="mt-1 text-sm text-white/50">تصنيفات</p></div>
            <div className="px-3 py-2"><p className="text-2xl font-black text-white">6</p><p className="mt-1 text-sm text-white/50">كاتب</p></div>
          </div>
        </div>
      </section>

      <section id="featured" className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8">
        <div className="mb-9 flex items-end justify-between gap-4">
          <div>
            <span className="text-sm font-bold text-brand">مميز</span>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">مقالات مختارة</h2>
            <p className="mt-2 text-white/55">محتوى منتقى لبدء رحلة تعلمك</p>
          </div>
          <Link to="/blog" className="shrink-0 text-sm font-bold text-brand hover:text-orange-300 sm:text-base">عرض الكل ←</Link>
        </div>
        {featured[0] && (
          <article className="group overflow-hidden rounded-3xl border border-white/[0.08] bg-[#151515] transition hover:border-brand/40 lg:flex">
            <Link to={`/blog/${featured[0].slug}`} className="relative block h-64 shrink-0 overflow-hidden lg:h-auto lg:w-1/2">
              <img src={featured[0].image} alt={featured[0].title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute right-5 top-5 rounded-full bg-brand px-4 py-2 text-sm font-bold text-white">مميز ★</span>
            </Link>
            <div className="flex flex-1 flex-col justify-center p-6 sm:p-9 lg:w-1/2">
              <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-white/55">
                <span className="rounded-full border border-brand/25 bg-brand/10 px-3 py-1 font-bold text-brand">{featured[0].category}</span>
                <span>{featured[0].readTime}</span>
              </div>
              <Link to={`/blog/${featured[0].slug}`}>
                <h3 className="text-2xl font-black leading-snug transition group-hover:text-brand sm:text-3xl">{featured[0].title}</h3>
              </Link>
              <p className="mt-4 text-base leading-8 text-white/60">{featured[0].excerpt}</p>
              <div className="mt-7 flex items-center justify-between border-t border-white/[0.08] pt-5">
                <span className="flex items-center gap-3">
                  <img src={featured[0].author.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />
                  <span>
                    <span className="block font-bold">{featured[0].author.name}</span>
                    <span className="mt-0.5 block text-xs text-white/45">{new Date(`${featured[0].date}T00:00:00`).toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" })}</span>
                  </span>
                </span>
                <Link to={`/blog/${featured[0].slug}`} className="font-bold text-brand transition group-hover:text-orange-300">اقرأ المقال ←</Link>
              </div>
            </div>
          </article>
        )}
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {featured.slice(1).map((post) => (
            <PostCard key={post.id} post={post} view="grid" />
          ))}
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-white/[0.02]">
        <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8">
          <div className="mb-9">
            <span className="text-sm font-bold text-brand">التصنيفات</span>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">استكشف حسب الموضوع</h2>
            <p className="mt-2 text-white/55">اعثر على محتوى مصمم حسب اهتماماتك</p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {categories.map((category) => {
              const count = POSTS.filter((post) => post.category === category).length;
              const cover = POSTS.find((post) => post.category === category)?.image;
              return (
                <Link
                  key={category}
                  to={`/blog?category=${encodeURIComponent(category)}`}
                  className="group relative flex min-h-40 flex-col justify-end overflow-hidden rounded-2xl border border-white/10 p-5 transition hover:border-brand/60 sm:min-h-48"
                >
                  <img src={cover} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-65 transition duration-700 group-hover:scale-105 group-hover:opacity-80" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-black/10" />
                  <span className="relative">
                    <span className="block text-xl font-extrabold">{category}</span>
                    <span className="mt-1 block text-sm text-white/65">{count} مقالة</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8">
        <div className="mb-9 flex items-end justify-between gap-4">
          <div>
            <span className="text-sm font-bold text-brand">الأحدث</span>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">أحدث المقالات</h2>
            <p className="mt-2 text-white/55">محتوى جديد طازج من المطبعة</p>
          </div>
          <Link to="/blog" className="shrink-0 text-sm font-bold text-brand hover:text-orange-300">عرض جميع المقالات ←</Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {latest.map((post) => (
            <PostCard key={post.id} post={post} view="list" />
          ))}
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-white/[0.02] px-5 py-16 text-center sm:px-8">
        <div className="mx-auto max-w-3xl">
          <span className="text-3xl text-brand" aria-hidden="true">✉</span>
          <h2 className="mt-4 text-3xl font-black">اشترك في نشرتنا الإخبارية</h2>
          <p className="mt-3 text-white/60">احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>
          <div className="mt-7 flex justify-center">
            <Link to="/blog" className="rounded-full bg-brand px-7 py-3.5 font-extrabold text-white transition hover:bg-orange-500">اكتشف أحدث المقالات</Link>
          </div>
          <p className="mt-5 text-xs text-white/40">انضم إلى مجتمع محبي التصوير • محتوى جديد باستمرار • يمكنك التوقف في أي وقت</p>
        </div>
      </section>
    </>
  );
}