import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getGlossaryTerm, GLOSSARY_TERMS, isGlossaryIndexable } from "@/lib/glossary-data";
import StructuredData from "@/components/seo/StructuredData";
import {
  getArticleSchema,
} from "@/components/seo/ArticleSchema";
import {
  buildBreadcrumbsFromPath,
  getBreadcrumbListSchema,
} from "@/components/seo/BreadcrumbListSchema";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return GLOSSARY_TERMS.map((term) => ({ slug: term.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const term = getGlossaryTerm(slug);
  if (!term) {
    return { title: "Term Not Found" };
  }
  return {
    title: term.slug === 'vdc' ? 'What Is VDC?' : `What Is ${term.term}?`,
    description: term.metaDescription || term.definition,
    keywords: [
      `${term.slug} definition`,
      `what is ${term.slug}`,
      `${term.term.toLowerCase()} meaning`,
      `${term.category.toLowerCase()}`,
      "construction glossary",
    ],
    alternates: {
      canonical: `https://spacecapture.ai/glossary/${slug}`,
    },
    robots: { index: isGlossaryIndexable(term), follow: true },
    openGraph: {
      type: "article",
      title: `What Is ${term.term}? | SpaceCapture Glossary`,
      description: term.metaDescription || term.definition,
      url: `https://spacecapture.ai/glossary/${slug}`,
      siteName: "SpaceCapture",
      publishedTime: term.publishedAt,
      modifiedTime: term.updatedAt ?? term.publishedAt,
      authors: ["Bibin Prathap"],
    },
  };
}

export default async function GlossaryTermPage({ params }: PageProps) {
  const { slug } = await params;
  const term = getGlossaryTerm(slug);

  if (!term) {
    notFound();
  }

  const related = (term.relatedSlugs || [])
    .map((slug) => getGlossaryTerm(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const datePublished = term.publishedAt ?? "2026-11-29";
  const articleSchema = getArticleSchema({
    headline: `What Is ${term.term}?`,
    description: term.definition,
    url: `https://spacecapture.ai/glossary/${slug}`,
    datePublished,
    dateModified: term.updatedAt ?? datePublished,
    authorName: "Bibin Prathap",
    authorUrl: "https://spacecapture.ai/about-us",
    category: term.category,
    keywords: [term.term, term.category, "glossary"],
  });
  const breadcrumbSchema = getBreadcrumbListSchema(
    buildBreadcrumbsFromPath(`/glossary/${term.slug}`)
  );

  return (
    <main className="bg-white min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-6 prose prose-lg">
        <nav className="text-sm text-slate-500 not-prose mb-6">
          <Link href="/" className="hover:text-indigo-600">Home</Link>
          {" / "}
          <Link href="/glossary" className="hover:text-indigo-600">Glossary</Link>
          {" / "}
          <span className="text-slate-700">{term.term}</span>
        </nav>

        <p className="text-sm uppercase tracking-wider text-indigo-600 font-semibold not-prose">
          {term.category}
        </p>
        <h1>{term.term}</h1>

        <p className="lead text-xl text-slate-800 font-medium">
          {term.definition}
        </p>

        <div dangerouslySetInnerHTML={{ __html: termHtml(term.details) }} />

        {related.length > 0 && (
          <section className="not-prose mt-12 pt-8 border-t border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Related Terms
            </h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/glossary/${r.slug}`}
                    className="block bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 border border-slate-200 p-4 rounded-lg transition"
                  >
                    <span className="font-semibold text-slate-900">
                      {r.term}
                    </span>
                    <p className="text-sm text-slate-600 mt-1 line-clamp-2">
                      {r.definition}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="not-prose mt-12 pt-8 border-t border-slate-200">
          <h2 className="text-xl font-bold text-slate-900">Explore this topic</h2>
          <p className="text-slate-700">
            {serviceContext(term.slug)} Browse the <Link href="/glossary" className="text-indigo-600 underline">construction glossary</Link>, or see how teams use{" "}
            <Link href="/field-inspection-software" className="text-indigo-600 underline">field inspection software</Link>{" "}
            and <Link href="/construction-inspection-software" className="text-indigo-600 underline">construction inspection software</Link> to capture site evidence and close actions.
          </p>
        </section>

        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@graph": [articleSchema, breadcrumbSchema],
          }}
        />
      </div>
    </main>
  );
}

function serviceContext(slug: string): string {
  if (["confined-space", "fall-protection", "osha", "ppe"].includes(slug))
    return "For safety topics, teams need a record of the hazard, control, responsible person, and follow-up at the work area.";
  if (["cost-plus", "construction-contract", "change-order", "warranty"].includes(slug))
    return "For contract and commercial topics, dated field records connect approved direction, observed work, and closeout evidence.";
  if (["gantt-chart", "lean-construction", "construction-project-manager", "general-contractor"].includes(slug))
    return "For project delivery topics, shared field updates help coordinators compare planned work with verified site conditions.";
  if (["bim", "computer-vision", "green-building"].includes(slug))
    return "For technology and building performance topics, inspections can connect model or sustainability requirements to evidence from the installed work.";
  if (["work-order", "construction-defect"].includes(slug))
    return "For issue tracking, a clear observation, owner, due date, and verification record make the next action visible to the team.";
  return "Construction teams can use consistent field records to connect this topic to the work, responsible trade, and verified outcome.";
}

// Render the markdown-ish `details` string as HTML. The data uses simple
// `##` / `###` headings and paragraphs separated by blank lines; we parse
// it here so we don't have to ship a markdown lib for static content.
function termHtml(details: string): string {
  const lines = details.split(/\r?\n/);
  let html = "";
  let inUl = false;
  let inOl = false;
  let paraBuf: string[] = [];

  const flushPara = () => {
    if (paraBuf.length === 0) return;
    html += `<p>${paraBuf.join(" ")}</p>`;
    paraBuf = [];
  };
  const flushLists = () => {
    if (inUl) {
      html += "</ul>";
      inUl = false;
    }
    if (inOl) {
      html += "</ol>";
      inOl = false;
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flushPara();
      flushLists();
      continue;
    }
    if (line.startsWith("### ")) {
      flushPara();
      flushLists();
      html += `<h3>${line.slice(4)}</h3>`;
      continue;
    }
    if (line.startsWith("## ")) {
      flushPara();
      flushLists();
      html += `<h2>${line.slice(3)}</h2>`;
      continue;
    }
    if (line.startsWith("- ")) {
      flushPara();
      if (!inUl) {
        flushLists();
        html += "<ul>";
        inUl = true;
      }
      html += `<li>${line.slice(2)}</li>`;
      continue;
    }
    if (/^\d+\.\s/.test(line)) {
      flushPara();
      if (!inOl) {
        flushLists();
        html += "<ol>";
        inOl = true;
      }
      html += `<li>${line.replace(/^\d+\.\s/, "")}</li>`;
      continue;
    }
    paraBuf.push(inlineMarkdown(line));
  }
  flushPara();
  flushLists();
  return html;
}

function inlineMarkdown(line: string): string {
  return line
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/_(.+?)_/g, "<em>$1</em>")
    .replace(/`(.+?)`/g, "<code>$1</code>");
}
