import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import ConstructionWhiteboard from '@/components/tools/ConstructionWhiteboard';
import CallToAction from '@/components/CallToAction';
import RelatedTools from '@/components/tools/RelatedTools';
import './whiteboard.css';

const PAGE_URL = 'https://spacecapture.ai/tools/construction-whiteboard';

const FAQS = [
  {
    question: 'Is this construction whiteboard free to use?',
    answer:
      'Yes. The whiteboard is completely free and does not require an account or sign-up. Open the page and start sketching; your board is saved in this browser for your next visit.',
  },
  {
    question: 'Does the whiteboard save my work automatically?',
    answer:
      'Your drawings, shapes, text, and sticky notes are saved automatically in your browser localStorage. Refresh the page or come back later on the same device and browser to continue where you left off. Clearing your browser site data removes the saved board.',
  },
  {
    question: 'Can I undo, redo, or clear the whole board?',
    answer:
      'Yes. Use the Undo and Redo buttons while you work, or press Ctrl+Z and Ctrl+Y on a keyboard. Clear removes everything from the board after a confirmation prompt, and you can still use Undo to bring the board back during the same session.',
  },
  {
    question: 'Can I export my whiteboard as an image?',
    answer:
      'Yes. Select Export PNG to download the current board as a PNG image. The export includes all freehand drawings, shapes, lines, text, and sticky notes on a white background, ready to paste into a report or share with your team.',
  },
  {
    question: 'Does the whiteboard work on mobile devices?',
    answer:
      'Yes. The toolbar wraps for smaller screens and the canvas supports touch drawing, dragging sticky notes, and text entry. For the best experience, use your phone or tablet in portrait or landscape orientation with the browser zoom set to the default level.',
  },
];

export const metadata: Metadata = {
  title: { absolute: 'Free Online Construction Whiteboard | SpaceCapture AI' },
  description:
    'Create construction sketches, organize site issues and plan project activities with this free online construction whiteboard.',
  keywords: [
    'construction whiteboard',
    'free online whiteboard',
    'construction sketch tool',
    'site issue whiteboard',
    'construction planning board',
    'online whiteboard no sign up',
    'construction site sketch',
    'sticky notes whiteboard',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Free Online Construction Whiteboard | SpaceCapture AI',
    description:
      'Create construction sketches, organize site issues and plan project activities with this free online construction whiteboard.',
    url: PAGE_URL,
    type: 'website',
    siteName: 'SpaceCapture AI',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Online Construction Whiteboard | SpaceCapture AI',
    description:
      'Create construction sketches, organize site issues and plan project activities with this free online construction whiteboard.',
  },
};

export default function ConstructionWhiteboardPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Free Online Construction Whiteboard',
        applicationCategory: 'ConstructionApplication',
        operatingSystem: 'Web',
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description:
          'A free browser-based construction whiteboard for freehand sketches, shapes, text, and sticky notes. Export your board as a PNG and keep it saved locally with no registration.',
        url: PAGE_URL,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': PAGE_URL,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://spacecapture.ai',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Free Construction Tools',
            item: 'https://spacecapture.ai/tools',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Construction Whiteboard',
            item: PAGE_URL,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main>
        <section className="border-b border-slate-100 bg-white pb-16 pt-32 text-center">
          <div className="container mx-auto px-4">
            <span className="mb-4 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              Free Construction Tool
            </span>
            <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-slate-900 md:text-6xl">
              Free Online Construction Whiteboard
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600 md:text-xl">
              Sketch site conditions, organize issues, and plan project activities on a simple
              browser-based whiteboard. No registration required.
            </p>
          </div>
        </section>

        <section className="bg-white py-12 md:py-20">
          <div className="container mx-auto max-w-5xl px-4">
            <ConstructionWhiteboard />
          </div>
        </section>

        <section className="border-t border-slate-100 bg-white py-20">
          <div className="container mx-auto max-w-3xl px-4">
            <article className="prose prose-lg prose-slate mx-auto">
              <h2 className="mb-6 text-3xl font-bold text-slate-900">
                A Simple Whiteboard Built for Construction Planning
              </h2>
              <p>
                Sometimes a site walkthrough or a morning coordination meeting needs a quick place to
                think out loud. This free online construction whiteboard gives you a blank canvas for
                freehand sketches, rectangles, circles, straight lines, text labels, and sticky notes
                &mdash; without a login, installation, or heavy project management setup.
              </p>
              <p>
                Use it to mark up a site sequence, record open issues, sketch a temporary work zone, or
                group tasks by area. Everything stays in your browser, and the whole board can be
                exported as a PNG when you are ready to share it.
              </p>

              <h2 className="mb-4 mt-12 text-3xl font-bold text-slate-900">How to Use the Whiteboard</h2>
              <ol className="mb-8 list-decimal space-y-3 pl-6">
                <li>
                  <strong>Draw and erase:</strong> Select the Pen tool, choose an ink color, and drag
                  on the canvas to draw freehand. Switch to the Eraser to remove marks.
                </li>
                <li>
                  <strong>Add shapes and text:</strong> Pick Rectangle, Circle, or Line and drag to
                  size the shape. Choose Text, click where the label belongs, type your text, and
                  press Enter.
                </li>
                <li>
                  <strong>Use sticky notes:</strong> Select Sticky note to add a note, then type your
                  message. With the Select tool active, drag notes to reposition them. Use the Edit
                  note and Delete note buttons to update or remove the selected note.
                </li>
                <li>
                  <strong>Adjust colors and history:</strong> Choose from simple ink and note colors,
                  and use Undo or Redo at any time. Clear removes the entire board after you confirm.
                </li>
                <li>
                  <strong>Export and return later:</strong> Select Export PNG to download your board.
                  Your work is auto-saved in this browser and restored after a refresh.
                </li>
              </ol>

              <div className="my-10 rounded-xl border-l-4 border-blue-600 bg-blue-50 p-6">
                <strong className="text-slate-900">Site tip:</strong> Sticky notes are ideal for
                tracking open snags, material deliveries, or inspection follow-ups. Drag related
                notes into groups on the canvas and export a PNG for your daily report.
              </div>

              <h2 className="mb-4 mt-12 text-3xl font-bold text-slate-900">
                When a Construction Whiteboard Helps
              </h2>
              <p>
                A whiteboard is often the fastest way to align a small crew before work starts. Sketch
                a delivery route for a tight site, outline the order of tasks for the day, or mark
                where an issue was spotted during a walkthrough. Because the board is intentionally
                lightweight, it loads quickly on a phone or tablet and keeps the focus on the sketch
                rather than on configuration.
              </p>
              <p>
                When your planning moves from a quick sketch to a shared field workflow,{' '}
                <Link href="/construction-site-management" className="font-semibold text-blue-600 hover:underline">
                  SpaceCapture AI site planning and management tools
                </Link>{' '}
                add inspections, defect detection, photo evidence, and shareable reports on top of the
                same site information.
              </p>

              <h2 className="mb-4 mt-12 text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
              <div className="space-y-8">
                {FAQS.map((faq) => (
                  <div key={faq.question}>
                    <h3 className="mb-2 text-xl font-bold text-slate-900">{faq.question}</h3>
                    <p className="leading-relaxed text-slate-600">{faq.answer}</p>
                  </div>
                ))}
              </div>

              <h2 className="mb-4 mt-12 text-3xl font-bold text-slate-900">More Free Construction Tools</h2>
              <p>
                Browse all{' '}
                <Link href="/tools" className="font-semibold text-blue-600 hover:underline">
                  SpaceCapture free construction tools
                </Link>
                , including the{' '}
                <Link
                  href="/tools/construction-project-tracker"
                  className="font-semibold text-blue-600 hover:underline"
                >
                  Construction Project Tracker
                </Link>{' '}
                for tracking progress and tasks, and the{' '}
                <Link
                  href="/tools/free-online-cad-viewer"
                  className="font-semibold text-blue-600 hover:underline"
                >
                  Free Online CAD Viewer
                </Link>{' '}
                for reviewing drawings in your browser.
              </p>
            </article>
          </div>
        </section>

        <RelatedTools currentToolName="Construction Whiteboard" />
        <CallToAction />
      </main>
    </div>
  );
}
