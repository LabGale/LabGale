import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyCodeButton } from "@/components/guides/CopyCodeButton";
import { GUIDES } from "@/data/guides.data";
import type { GuideBlock } from "@/data/guides.data";
import { SITE_CONFIG } from "@/config/site.config";

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES.find((item) => item.slug === slug);
  if (!guide) {
    return { title: "Guida non trovata" };
  }
  return {
    title: `${guide.title} | ${SITE_CONFIG.productName}`,
    description: guide.summary,
  };
}

function RenderGuideBlock({
  block,
  tableLabel,
}: {
  block: GuideBlock;
  tableLabel: string;
}) {
  if (block.type === "paragraph") {
    return <p className="leading-relaxed text-content-secondary">{block.text}</p>;
  }

  if (block.type === "list") {
    return (
      <ul className="list-disc space-y-2 pl-6 leading-relaxed text-content-secondary">
        {block.items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    );
  }

  if (block.type === "code") {
    return (
      <div className="overflow-hidden rounded-lg border border-slate-700 bg-slate-900">
        <div className="flex flex-col gap-3 border-b border-slate-700 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-body-sm font-semibold text-slate-100">{block.label}</p>
          <CopyCodeButton code={block.code} />
        </div>
        <pre className="overflow-x-auto p-4 text-body-sm leading-relaxed text-slate-100">
          <code>{block.code}</code>
        </pre>
      </div>
    );
  }

  if (block.type === "note") {
    const isWarning = block.tone === "warning";
    return (
      <aside
        role="note"
        className={`rounded-lg border p-4 ${
          isWarning
            ? "border-amber-300 bg-amber-50 text-amber-950"
            : "border-sky-200 bg-sky-50 text-sky-950"
        }`}
      >
        <h3 className="font-semibold">{block.title}</h3>
        <p className="mt-1 text-body-sm leading-relaxed">{block.text}</p>
      </aside>
    );
  }

  if (block.type === "table") {
    return (
      <div className="overflow-x-auto rounded-lg border border-border-subtle">
        <table aria-label={tableLabel} className="w-full min-w-[32rem] border-collapse text-left text-body-sm">
          <thead className="bg-slate-100 text-content-primary">
            <tr>
              {block.headers.map((header) => (
                <th key={header} scope="col" className="border-b border-border-subtle px-4 py-3 font-semibold">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-b border-border-subtle last:border-0">
                {row.map((cell, cellIndex) => (
                  cellIndex === 0 ? (
                    <th key={cellIndex} scope="row" className="px-4 py-3 align-top font-semibold text-content-primary">
                      {cell}
                    </th>
                  ) : (
                    <td key={cellIndex} className="px-4 py-3 align-top leading-relaxed text-content-secondary">
                      {cell}
                    </td>
                  )
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  const isInternal = block.href.startsWith("/");
  return isInternal ? (
    <Link href={block.href} className="inline-flex min-h-11 items-center font-semibold text-brand-700 hover:underline">
      {block.label} <span className="ml-1" aria-hidden="true">→</span>
    </Link>
  ) : (
    <a
      href={block.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center font-semibold text-brand-700 hover:underline"
    >
      {block.label} <span className="ml-1" aria-hidden="true">↗</span>
    </a>
  );
}

export default async function GuideDetailPage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = GUIDES.find((item) => item.slug === slug);
  if (!guide) {
    notFound();
  }

  return (
    <article className="py-12 md:py-16">
      <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-body-sm text-content-muted">
          <Link href="/" className="hover:text-content-primary">Home</Link>
          <span aria-hidden="true"> / </span>
          <Link href="/assistenza" className="hover:text-content-primary">Assistenza</Link>
          <span aria-hidden="true"> / </span>
          <Link href="/assistenza/guide" className="hover:text-content-primary">Guide</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page" className="font-medium text-content-primary">{guide.title}</span>
        </nav>

        <header className="space-y-4">
          <h1 className="text-display font-extrabold tracking-tight text-content-primary md:text-[40px]">
            {guide.title}
          </h1>
          <p className="text-body-lg leading-relaxed text-content-secondary">
            {guide.summary}
          </p>
        </header>

        <nav aria-label="Indice della guida" className="rounded-xl border border-border-subtle bg-slate-50 p-5">
          <h2 className="font-semibold text-content-primary">In questa guida</h2>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-body-sm text-content-secondary">
            {guide.sections.map((section, index) => (
              <li key={section.heading}>
                <a className="hover:text-brand-700 hover:underline" href={`#section-${index + 1}`}>
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-8">
          {guide.sections.map((section, index) => (
            <section
              key={section.heading}
              id={`section-${index + 1}`}
              className="scroll-mt-24 space-y-4 border-b border-border-subtle pb-8 last:border-0"
            >
              <h2 className="text-heading-2 font-bold text-content-primary">
                {section.heading}
              </h2>
              <div className="space-y-4">
                {section.blocks.map((block, blockIndex) => (
                  <RenderGuideBlock
                    key={`${section.heading}-${blockIndex}`}
                    block={block}
                    tableLabel={`${guide.title}: ${section.heading}`}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="flex flex-wrap gap-4 border-t border-border-subtle pt-6">
          <Link href="/assistenza/guide" className="inline-flex min-h-11 items-center font-semibold text-brand-700 hover:underline">
            Tutte le guide
          </Link>
          <Link href="/scarica" className="inline-flex min-h-11 items-center font-semibold text-brand-700 hover:underline">
            Release e download
          </Link>
        </footer>
      </div>
    </article>
  );
}
