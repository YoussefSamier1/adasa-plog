import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="photo-grid-background relative isolate flex min-h-[560px] items-center justify-center overflow-hidden px-5 py-20 text-center">
      <div className="hero-glow absolute inset-x-0 bottom-0 -z-10 mx-auto h-96 max-w-4xl" />
      <div className="max-w-3xl">
        <span className="inline-flex rounded-full border border-brand/30 bg-brand/10 px-4 py-2 text-sm font-bold text-brand">من نحن</span>
        <h1 className="mt-6 text-4xl font-black leading-tight sm:text-6xl">نرى العالم <span className="text-brand">بعدسة مختلفة</span></h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/65">
          عدسة مساحة تجمع محبي التصوير الفوتوغرافي، وتقدم لهم دروساً وأفكاراً تساعدهم على اكتشاف قصص جديدة في كل صورة.
        </p>
        <Link to="/blog" className="mt-8 inline-flex rounded-full bg-brand px-7 py-3.5 font-extrabold text-white transition hover:bg-orange-500">اكتشف المقالات</Link>
      </div>
    </section>
  );
}
