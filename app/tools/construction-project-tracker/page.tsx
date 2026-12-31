import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import ConstructionProjectTracker from '@/components/tools/ConstructionProjectTracker';
import CallToAction from '@/components/CallToAction';
import RelatedTools from '@/components/tools/RelatedTools';

const PAGE_URL = 'https://spacecapture.ai/tools/construction-project-tracker';

const FAQS = [
  {
    question: 'Is this construction project tracker free to use?',
    answer:
      'Yes. The tracker is completely free and does not require an account. Your demo projects, tasks, and inspections are saved in this browser so you can refresh the page and pick up where you left off.',
  },
  {
    question: 'Is my project data stored on SpaceCapture servers?',
    answer:
      'No. Anonymous demo data stays in your browser localStorage and is separate from SpaceCapture customer records. Clearing your browser data or using Reset Demo removes it. For shared team records, sign in to SpaceCapture.',
  },
  {
    question: 'How do I update project progress?',
    answer:
      'Enter a progress value between 0 and 100 when saving a project, or change it inline in the project table at any time. Use the Edit button to update the project name, deadline, or progress, and the average progress card recalculates automatically.',
  },
  {
    question: 'Can I assign tasks to supervisors and update their status?',
    answer:
      'Yes. Add a task with its name, supervisor, and status (Pending, In Progress, or Completed). You can reassign the supervisor or change the status directly in the task table, and the pending tasks count updates immediately.',
  },
  {
    question: 'How do I track pending inspections?',
    answer:
      'Add an inspection with its name, related project, and status. Switch the status between Pending and Completed in the inspection table, and the Project Overview will show how many inspections are still pending.',
  },
];

export const metadata: Metadata = {
  title: { absolute: 'Free Construction Project Tracker | SpaceCapture AI' },
  description:
    'Track construction project progress, assign site tasks and monitor pending inspections with this free construction project tracker.',
  keywords: [
    'construction project tracker',
    'free project tracker',
    'construction task tracker',
    'inspection tracker',
    'construction progress tracker',
    'site task tracker',
    'construction project management tool',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Free Construction Project Tracker | SpaceCapture AI',
    description:
      'Track construction project progress, assign site tasks and monitor pending inspections with this free construction project tracker.',
    url: PAGE_URL,
  },
};

export default function ConstructionProjectTrackerPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Construction Project Tracker',
        applicationCategory: 'ConstructionApplication',
        operatingSystem: 'Web',
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description:
          'A free browser-based construction project tracker for monitoring project progress, assigning site tasks to supervisors, and tracking inspections.',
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
              Free Construction Project Tracker
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600 md:text-xl">
              Track project progress, assign site tasks to supervisors, and monitor pending inspections
              in one simple browser-based tracker. No registration required.
            </p>
          </div>
        </section>

        <section className="bg-white py-12 md:py-20">
          <div className="container mx-auto max-w-5xl px-4">
            <ConstructionProjectTracker />
          </div>
        </section>

        <section className="border-t border-slate-100 bg-white py-20">
          <div className="container mx-auto max-w-3xl px-4">
            <article className="prose prose-lg prose-slate mx-auto">
              <h2 className="mb-6 text-3xl font-bold text-slate-900">
                Simple Construction Project Tracking for Field Teams
              </h2>
              <p>
                Keeping a construction project on schedule starts with three basics: knowing how far each
                project has progressed, who is responsible for the next site task, and which inspections
                are still pending. This free construction project tracker puts those essentials on one
                screen without a heavy project management setup.
              </p>
              <p>
                Every anonymous demo record is stored only in your browser, so you can test the workflow
                before moving your team to a shared system. Nothing entered here is written to SpaceCapture
                customer data.
              </p>

              <h2 className="mb-4 mt-12 text-3xl font-bold text-slate-900">How to Use the Tracker</h2>
              <ol className="mb-8 list-decimal space-y-3 pl-6">
                <li>
                  <strong>Add a project:</strong> Enter the project name, deadline, and current progress
                  from 0 to 100%, then select <em>Save Project</em>. Use <em>Edit</em> to change details
                  later or update progress directly in the project table.
                </li>
                <li>
                  <strong>Assign site tasks:</strong> Add a task name, supervisor, and status. Update the
                  supervisor or switch the status between Pending, In Progress, and Completed inline as
                  work moves forward.
                </li>
                <li>
                  <strong>Track inspections:</strong> Add each inspection with its project name and status.
                  Mark it Completed when it passes, and watch the pending inspections count drop.
                </li>
                <li>
                  <strong>Review the overview:</strong> The summary cards show total projects, average
                  project progress, pending tasks, and pending inspections. Your data persists across
                  refreshes until you select Reset Demo.
                </li>
              </ol>

              <div className="my-10 rounded-xl border-l-4 border-blue-600 bg-blue-50 p-6">
                <strong className="text-slate-900">Field note:</strong> This tracker is intentionally
                lightweight. It is designed for quick daily check-ins and pre-inspection planning, not for
                schedules, budgets, or document control.
              </div>

              <h2 className="mb-4 mt-12 text-3xl font-bold text-slate-900">Why Track Progress, Tasks, and Inspections Together?</h2>
              <p>
                A project can look 80% complete on paper while a pending inspection quietly holds up the
                next phase. Keeping progress, task ownership, and inspection status in the same view makes
                those bottlenecks easier to spot during a morning site walk or a weekly coordination call.
                When you are ready to replace paper checklists and photo logs, SpaceCapture adds
                AI-assisted inspections, defect detection, and shareable reports on top of the same field
                workflow.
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
                Estimate project costs, materials, and labor before you set the schedule. Browse all{' '}
                <Link href="/tools" className="font-semibold text-blue-600 hover:underline">
                  SpaceCapture free construction tools
                </Link>
                , including the{' '}
                <Link
                  href="/tools/construction-cost-calculator"
                  className="font-semibold text-blue-600 hover:underline"
                >
                  Construction Cost Calculator
                </Link>{' '}
                and{' '}
                <Link
                  href="/tools/labor-cost-calculator"
                  className="font-semibold text-blue-600 hover:underline"
                >
                  Labor Cost Calculator
                </Link>
                .
              </p>
            </article>
          </div>
        </section>

        <RelatedTools currentToolName="Construction Project Tracker" />
        <CallToAction />
      </main>
    </div>
  );
}
