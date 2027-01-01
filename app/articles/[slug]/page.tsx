import { notFound } from "next/navigation";
import { articles } from "@/data/publications";

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <header className="border-b border-zinc-200 pb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
          {article.category}
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-black sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-4 text-sm text-black">
          By <span className="font-medium text-black">{article.author}</span> ·{" "}
          {article.date} · {article.readTime}
        </p>
      </header>

      {article.image && (
  <div className="my-8 overflow-hidden rounded-2xl border border-neutral-200">
    <img
      src={article.image}
      alt={article.title}
      className="max-h-[480px] w-full object-cover"
    />
  </div>
)}

      <div className="mt-8 space-y-5 text-base leading-relaxed text-zinc-800">
        {article.content.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {article.footnotes && article.footnotes.length > 0 && (
        <section className="mt-12 border-t border-zinc-200 pt-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
            Footnotes
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-zinc-600">
            {article.footnotes.map((note, index) => (
              <li key={index}>{note}</li>
            ))}
          </ol>
        </section>
      )}
    </article>
  );
}