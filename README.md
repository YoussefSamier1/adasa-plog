# عدسة - Photography Blog

مشروع مدونة تصوير فوتوغرافي مبني بـ React + TypeScript + Vite + Tailwind CSS + React Router.

## التشغيل

```bash
npm install
npm run dev
```

## البناء

```bash
npm run build
```

## الصفحات

- `/` الصفحة الرئيسية
- `/blog` صفحة المدونة مع البحث والتصنيفات وتبديل العرض و Pagination
- `/blog/:slug` صفحة تفاصيل التدوينة
- أي مسار غير موجود يعرض صفحة 404

## البيانات

البيانات موجودة في `src/data/posts.json`.
