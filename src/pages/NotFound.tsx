import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-5 py-20 text-center">
      <div className="relative">
        <span aria-hidden="true" className="absolute inset-0 -z-10 rounded-full bg-brand/20 blur-3xl" />
        <p className="text-8xl font-black tracking-tight text-brand sm:text-9xl">404</p>
      </div>
      <h1 className="mt-4 text-3xl font-black sm:text-4xl">هذه اللقطة خارج الإطار</h1>
      <p className="mt-4 max-w-lg leading-7 text-white/60">
        الصفحة التي تبحث عنها غير موجودة، ربما تغيّر الرابط أو تمت إزالته.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="rounded-full bg-brand px-6 py-3 font-bold text-white transition hover:bg-orange-500">
          الرئيسية
        </Link>
        <Link to="/blog" className="rounded-full border border-white/15 px-6 py-3 font-bold transition hover:border-brand hover:text-brand">
          تصفح المدونة
        </Link>
      </div>
    </section>
  );
}