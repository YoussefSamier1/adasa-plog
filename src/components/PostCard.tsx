import { Link } from "react-router-dom";
import type { Post } from "../types";

interface Props {
  post: Post;
  view: "grid" | "list";
}

export default function PostCard({ post, view }: Props) {
  const isGrid = view === "grid";

  return (
    <article
      className={`group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#151515] transition duration-300 hover:-translate-y-1 hover:border-brand/45 hover:shadow-xl hover:shadow-black/30 ${
        isGrid ? "flex flex-col" : "flex flex-col sm:flex-row"
      }`}
    >
      <Link
        to={`/blog/${post.slug}`}
        className={`relative block shrink-0 overflow-hidden ${isGrid ? "h-56 sm:h-64" : "h-52 sm:h-56 sm:w-80"}`}
      >
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute right-4 top-4 rounded-full border border-brand/30 bg-black/70 px-3 py-1 text-xs font-bold text-orange-300 backdrop-blur">
          {post.category}
        </span>
        {post.featured && (
          <span className="absolute left-4 top-4 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">
            مميز ★
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-white/55">
          <span>{post.readTime}</span>
          <span aria-hidden="true">•</span>
          <time dateTime={post.date}>{new Date(`${post.date}T00:00:00`).toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" })}</time>
        </div>

        <Link to={`/blog/${post.slug}`}>
          <h3 className="mb-3 text-xl font-extrabold leading-snug transition group-hover:text-brand">
            {post.title}
          </h3>
        </Link>

        <p className="mb-6 line-clamp-3 text-sm leading-7 text-white/60">{post.excerpt}</p>

        <div className="mt-auto flex items-center justify-between border-t border-white/[0.07] pt-4">
          <span className="flex items-center gap-2.5">
            <img src={post.author.avatar} alt="" loading="lazy" className="h-9 w-9 rounded-full object-cover" />
            <span>
              <span className="block text-sm font-bold text-white/85">{post.author.name}</span>
              <span className="mt-0.5 block text-xs text-white/45">{post.author.role}</span>
            </span>
          </span>
          <Link
            to={`/blog/${post.slug}`}
            className="text-sm font-bold text-brand transition group-hover:text-orange-300"
          >
            اقرأ المقال <span aria-hidden="true">←</span>
          </Link>
        </div>
      </div>
    </article>
  );
}