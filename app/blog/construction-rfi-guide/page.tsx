import type { Metadata } from 'next';
import Link from 'next/link';
import { BlogPostLayout } from '@/components/blog/BlogPostLayout';
import { AuthorBio } from '@/components/blog/AuthorBio';
import CallToAction from '@/components/CallToAction';

export const metadata: Metadata = {
  title: 'Construction RFIs: How to Write, Track, and Close Them',
  description:
    'Learn how to write a clear construction RFI, route it for review, track the response, and communicate the decision to the field team.',
  alternates: {
    canonical: 'https://spacecapture.ai/blog/construction-rfi-guide',
  },
};

export default function ConstructionRfiGuide() {
  return (
    <>
      <BlogPostLayout
        title="Construction RFIs: How to Write, Track, and Close Them"
        subtitle="A practical request for information workflow that helps teams resolve drawing and specification questions with a clear record."
        category="Project Management"
        readTime="9 min read"
        publishDate="Dec 28, 2026"
        description="Learn how to write a clear construction RFI, route it for review, track the response, and communicate the decision to the field team."
        url="https://spacecapture.ai/blog/construction-rfi-guide"
        slug="construction-rfi-guide"
        keywords={[
          'construction RFI',
          'construction RFI process',
          'how to write an RFI in construction',
          'RFI log construction',
          'request for information construction',
        ]}
      >
        <div className="prose-lg text-slate-600 max-w-none">
          <p className="lead text-xl text-slate-800 font-medium mb-8">
            A construction RFI is a written request to clarify project information that the team needs to build, coordinate, or inspect the work. A useful RFI points to the exact drawing or specification, describes the unresolved condition, and asks one answerable question. The response then needs to reach the people doing the work and stay attached to the project record.
          </p>

          <p>
            The process below gives project teams a repeatable way to prepare, review, route, and close RFIs. Always follow the project contract and document control procedure because required forms, recipients, and response dates vary by job.
          </p>

          <h2>When should a project team issue an RFI?</h2>
          <p>
            Use an RFI when a drawing, specification, approved submittal, or site condition leaves a material question unresolved. Common examples include conflicting dimensions between sheets, a missing detail, an unclear material requirement, or an existing condition that differs from the contract documents.
          </p>
          <p>
            First check the current drawing set, addenda, specifications, and prior responses. If the answer is already documented, update the team’s reference instead of submitting a duplicate question. RFIs also should not replace a submittal review, a safety stop-work process, or a formal change request when the contract requires a different route.
          </p>

          <h2>What to include in a construction RFI</h2>
          <ul>
            <li><strong>Identification:</strong> project, RFI number, subject, date submitted, sender, and recipient.</li>
            <li><strong>Location:</strong> building, floor, grid, room, area, or asset where the question applies.</li>
            <li><strong>Document references:</strong> drawing numbers and revisions, specification sections, detail references, and related submittals.</li>
            <li><strong>Observed condition:</strong> a short, factual description of the conflict, omission, or field condition.</li>
            <li><strong>One clear question:</strong> state the decision or information needed to proceed.</li>
            <li><strong>Supporting material:</strong> marked-up excerpts, dimensions, photos, or coordination views that make the issue easy to understand.</li>
            <li><strong>Needed-by date:</strong> explain the date using the work sequence and the project’s required response period.</li>
            <li><strong>Suggested option:</strong> include a proposed resolution when useful, clearly labeled as a suggestion for review.</li>
          </ul>

          <h2>A simple RFI writing example</h2>
          <p><strong>Subject:</strong> Beam opening coordination at Grid B-4, Level 2</p>
          <p><strong>References:</strong> Structural drawing S-204, revision 3, and mechanical drawing M-311, revision 2.</p>
          <p><strong>Condition:</strong> The duct route shown on M-311 crosses the beam at Grid B-4. The structural drawing does not show an opening at this location.</p>
          <p><strong>Question:</strong> Please confirm the approved routing or provide a revised detail for this location before the duct installation reaches the area.</p>
          <p>
            This example identifies the location and the documents reviewed, then asks for a decision without assuming that the beam can be modified. Project-specific forms may request additional fields.
          </p>

          <h2>Build a reliable RFI workflow</h2>
          <ol>
            <li><strong>Find and verify the issue.</strong> Confirm the latest document revisions and check whether a prior answer already addresses the condition.</li>
            <li><strong>Prepare the question.</strong> Keep the description factual, attach only relevant evidence, and identify the decision needed.</li>
            <li><strong>Review internally.</strong> Have the appropriate project lead check that the question is complete and routed to the correct reviewer.</li>
            <li><strong>Submit through the project’s official channel.</strong> Record the outgoing date and the response date requested under the contract process.</li>
            <li><strong>Monitor the open item.</strong> Assign an owner to check status and flag approaching dates while there is still time to coordinate the work.</li>
            <li><strong>Review the response.</strong> Confirm that it answers the question and identify any revised drawing, follow-up action, or potential scope change.</li>
            <li><strong>Distribute and implement.</strong> Send the response to affected supervisors and trades, update working documents, and brief crews before the work proceeds.</li>
            <li><strong>Close and retain the record.</strong> Capture the final response and any field follow-up in the project’s document system.</li>
          </ol>

          <h2>Keep an RFI log that supports decisions</h2>
          <p>
            A useful RFI log shows more than the RFI number and status. Include the subject, responsible sender, assigned reviewer, submitted date, response needed date, current status, days open, affected work area, and a link to the full record. Add a short note when a response changes coordination, sequencing, procurement, or field instructions.
          </p>
          <p>
            Review the log in coordination meetings and sort it by due date and affected work. Repeated questions in one system or area can reveal a drawing coordination issue that deserves a broader fix. If the response may affect cost or time, follow the contract’s notice and change management process separately. See our guide to <Link href="/blog/construction-change-order-guide" className="text-indigo-600 hover:underline">construction change orders</Link> for a documentation workflow.
          </p>

          <h2>Common RFI mistakes to avoid</h2>
          <ul>
            <li>Combining several unrelated questions under one RFI number.</li>
            <li>Leaving out drawing revisions, exact locations, or relevant photographs.</li>
            <li>Writing a vague subject such as “Need clarification” with no clear question.</li>
            <li>Submitting late, after procurement or installation has already depended on an assumption.</li>
            <li>Closing the item in the log without distributing the answer to affected field teams.</li>
            <li>Treating an RFI response as an approved change when the contract requires separate authorization.</li>
          </ul>

          <h2>Frequently asked questions</h2>
          <h3>What does RFI mean in construction?</h3>
          <p>RFI means request for information. It is a formal project question used to clarify information needed to coordinate or complete work.</p>

          <h3>Who is responsible for submitting an RFI?</h3>
          <p>The project’s contract and procedures define the roles. A subcontractor may raise the issue, while the general contractor or construction manager reviews and submits it through the agreed process.</p>

          <h3>Does an RFI response automatically authorize extra cost?</h3>
          <p>No. A response can clarify design intent or identify a potential change, but teams should follow the contract’s separate approval and notice requirements for changes to scope, cost, or time.</p>

          <h2>Make the answer usable in the field</h2>
          <p>
            An RFI is complete when the team can trace the question, answer, and field action. Keep the response with the related records, share it with the affected trades, and confirm that the current drawings and instructions reflect the decision. Consistent <Link href="/blog/construction-daily-report-guide" className="text-indigo-600 hover:underline">daily reports</Link> and photo records can help document what happened after the answer was issued.
          </p>
        </div>
        <AuthorBio />
      </BlogPostLayout>
      <CallToAction />
    </>
  );
}
