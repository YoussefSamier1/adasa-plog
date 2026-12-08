import { Link, useParams } from "react-router-dom";
import posts from "../data/posts.json";
import type { Post } from "../types";
import NotFound from "./NotFound";

const POSTS = posts.posts as Post[];

export default function BlogDetails() {
  const { slug } = useParams();
  const post = POSTS.find((item) => item.slug === slug);

  if (!post) return <NotFound />;

  const related = POSTS.filter(
    (item) => item.category === post.category && item.id !== post.id
  ).slice(0, 3);
  const contentBlocks = post.content
    .split(/\n{2,}/)
    .map((text) => text.trim())
    .filter(Boolean)
    .map((text, index) => ({
      id: `section-${index}`,
      heading: text.startsWith("## "),
      text: text.replace(/^##\s+/, "")
    }));
  const headings = contentBlocks.filter((block) => block.heading);

  return (
    <article className="pb-8">
      <header className="relative isolate flex min-h-[440px] items-end overflow-hidden border-b border-white/10 sm:min-h-[540px]">
        <img src={post.image} alt={post.title} className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-dark via-dark/75 to-dark/10" />
        <div className="mx-auto w-full max-w-7xl px-5 pb-12 pt-28 sm:px-8 sm:pb-16">
          <nav aria-label="مسار التنقل" className="mb-8 flex items-center gap-2 text-sm text-white/55">
            <Link to="/" className="transition hover:text-white">الرئيسية</Link>
            <span aria-hidden="true">/</span>
            <Link to="/blog" className="transition hover:text-white">المدونة</Link>
            <span aria-hidden="true">/</span>
            <span className="text-brand">{post.category}</span>
          </nav>
          <div className="max-w-4xl">
            <Link to={`/blog?category=${encodeURIComponent(post.category)}`} className="inline-flex rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-sm font-bold text-orange-300 transition hover:bg-brand/20">
              {post.category}
            </Link>
            <h1 className="mt-5 text-3xl font-black leading-tight sm:text-5xl md:text-6xl">{post.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">{post.excerpt}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm text-white/65">
              <img src={post.author.avatar} alt="" className="h-11 w-11 rounded-full border border-white/15 object-cover" />
              <span>
                <span className="block font-bold text-white">{post.author.name}</span>
                <span className="mt-0.5 block text-xs text-white/45">{post.author.role}</span>
              </span>
              <span aria-hidden="true">•</span>
              <time dateTime={post.date}>{new Date(`${post.date}T00:00:00`).toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" })}</time>
              <span aria-hidden="true">•</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16 lg:py-16">
        <div>
          <blockquote className="mb-8 rounded-2xl border-r-4 border-brand bg-white/[0.04] p-6 text-lg leading-8 text-white/80">
            {post.excerpt}
          </blockquote>
          <div className="space-y-5 text-lg leading-9 text-white/75">
            {contentBlocks.map((block) => (
              block.heading ? (
                <h2 key={block.id} id={block.id} className="scroll-mt-28 pt-5 text-2xl font-extrabold text-white">
                  {block.text}
                </h2>
              ) : (
                <p key={block.id}>{block.text}</p>
              )
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
            <span className="text-sm font-bold text-white/55">الوسوم:</span>
            {post.tags.map((tag) => (
              <Link key={tag} to={`/blog?category=${encodeURIComponent(post.category)}&q=${encodeURIComponent(tag)}`} className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-white/65 transition hover:border-brand/50 hover:text-brand">
                #{tag}
              </Link>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-card p-5">
            <img src={post.author.avatar} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-full object-cover" />
            <div>
              <span className="text-xs text-white/45">كاتب المقال</span>
              <h2 className="mt-1 font-extrabold">{post.author.name}</h2>
              <p className="mt-1 text-sm text-white/55">{post.author.role}</p>
              <p className="mt-2 text-sm leading-6 text-white/50">مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.</p>
            </div>
          </div>

          <Link to="/blog" className="mt-8 inline-flex items-center gap-2 font-bold text-brand transition hover:text-orange-300">
            <span aria-hidden="true">→</span> العودة إلى جميع المقالات
          </Link>
        </div>

        <aside className="space-y-5">
          <div className="rounded-2xl border border-white/[0.08] bg-card p-6 lg:sticky lg:top-28">
            <h2 className="text-lg font-extrabold">محتويات المقال</h2>
            <nav aria-label="محتويات المقال" className="mt-5 space-y-3">
              {headings.map((heading, index) => (
                <a key={heading.id} href={`#${heading.id}`} className="flex items-start gap-3 text-sm text-white/60 transition hover:text-brand">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/[0.06] text-xs">{index + 1}</span>
                  <span className="pt-1">{heading.text}</span>
                </a>
              ))}
            </nav>
            <div className="mt-7 border-t border-white/[0.08] pt-5">
              <h3 className="font-extrabold">عن هذا المقال</h3>
            <div className="mt-5 space-y-4">
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-4 text-sm">
                <span className="text-white/50">وقت القراءة</span><span className="font-bold">{post.readTime}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-4 text-sm">
                <span className="text-white/50">تاريخ النشر</span><time dateTime={post.date}>{post.date}</time>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/50">التصنيف</span><span className="font-bold text-brand">{post.category}</span>
              </div>
            </div>
            </div>
            <div className="mt-7 rounded-xl bg-brand/10 p-4">
              <h3 className="font-extrabold">اكتشف المزيد</h3>
              <p className="mt-2 text-sm leading-6 text-white/60">تابع القراءة واكتشف مقالات أخرى تساعدك على تطوير مهاراتك.</p>
              <Link to="/blog" className="mt-4 inline-block text-sm font-bold text-brand hover:text-orange-300">تصفح المدونة ←</Link>
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mx-auto mt-4 max-w-7xl border-t border-white/[0.07] px-5 py-14 sm:px-8">
          <div className="mb-7 flex items-end justify-between">
            <div>
              <span className="text-sm font-bold text-brand">واصل الاستكشاف</span>
              <h2 className="mt-2 text-2xl font-extrabold">مقالات ذات صلة</h2>
            </div>
            <Link to="/blog" className="text-sm font-bold text-brand hover:text-orange-300">عرض الكل ←</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/blog/${item.slug}`}
                className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-card transition hover:border-brand/50"
              >
                <img src={item.image} alt={item.title} loading="lazy" className="h-40 w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="p-5">
                  <span className="text-xs font-bold text-brand">{item.category}</span>
                  <h3 className="mt-2 font-bold leading-snug transition group-hover:text-brand">{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}