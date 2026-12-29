export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
}

export interface BlogMediaItem {
  type: 'image' | 'video';
  src: string;
  alt: string;
  caption: string;
  poster?: string;
}

export interface BlogMediaCollection {
  title: string;
  description: string;
  items: BlogMediaItem[];
}

export const blogMedia: Record<string, BlogMediaCollection> = {
  'construction-rfi-guide': {
    title: 'RFI workflow at a glance',
    description: 'How a drawing or specification question moves from the field to a clear, documented answer.',
    items: [
      {
        type: 'image',
        src: '/images/blog/rfi-workflow.svg',
        alt: 'Five-step construction RFI workflow: identify the issue, write one clear question, review internally, submit and track, close and apply',
        caption: 'Five steps from unresolved question to a field-ready decision.',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Project team reviewing construction data on a laptop',
        caption: 'Review the question internally so it reaches the right reviewer complete.',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Construction crew working on a jobsite',
        caption: 'The field team needs the final answer applied to the work, not just an RFI number.',
      },
    ],
  },
  'construction-change-order-guide': {
    title: 'Change order process at a glance',
    description: 'Record scope, cost, and schedule impact before changed work moves forward.',
    items: [
      {
        type: 'image',
        src: '/images/blog/change-order-workflow.svg',
        alt: 'Five-step change order process: trigger, document, price, approve, then build and log',
        caption: 'Trigger, document, price, approve, then build and update the log.',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Construction team reviewing work on site',
        caption: 'Document the field condition before pricing or starting changed work.',
      },
      {
        type: 'image',
        src: '/images/landscapeconstruction.webp',
        alt: 'Workers framing a building interior',
        caption: 'Confirm written approval before crews proceed with extra scope.',
      },
    ],
  },
  'construction-quality-control-plan': {
    title: 'Quality control plan loop',
    description: 'Who checks the work, when inspections happen, and how issues are closed.',
    items: [
      {
        type: 'image',
        src: '/images/blog/quality-control-loop.svg',
        alt: 'Quality control loop: plan, inspect, record, correct, verify, and close the loop',
        caption: 'A quality issue is not closed until the fix is verified and documented.',
      },
      {
        type: 'image',
        src: '/images/facility.webp',
        alt: 'Inspector checking overhead work from scaffolding',
        caption: 'Place inspection points where the work can still be checked and corrected.',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Laptop showing a project dashboard',
        caption: 'Keep checklist results, photos, and corrective actions connected to the record.',
      },
    ],
  },
  'construction-photo-documentation': {
    title: 'Photo documentation in practice',
    description: 'A repeatable capture sequence and how mobile field capture supports it.',
    items: [
      {
        type: 'image',
        src: '/images/blog/photo-capture-sequence.svg',
        alt: 'Standard photo capture sequence: context wide shot, location label, work in progress, detail close-up, link and log it',
        caption: 'Same angle, same label, every visit: a repeatable capture sequence.',
      },
      {
        type: 'video',
        src: '/videos/hero-phone.mp4',
        poster: '/images/hero-poster.jpg',
        alt: 'SpaceCapture mobile app capture walkthrough',
        caption: 'Mobile capture walkthrough: record site evidence in the field and keep it linked to the project.',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Workers on a construction site during progress capture',
        caption: 'Take context wide shots before work is covered or finishes begin.',
      },
      {
        type: 'image',
        src: '/images/facility.webp',
        alt: 'Worker documenting ceiling work from scaffolding',
        caption: 'Record concealed conditions and progress while they are still visible.',
      },
    ],
  },
  'construction-inspection-checklist': {
    title: 'Inspection checkpoints by phase',
    description: 'A visual summary of the seven project phases covered in the checklist, plus a look at visual inspection support.',
    items: [
      {
        type: 'image',
        src: '/images/blog/inspection-phases.svg',
        alt: 'Seven inspection phases: pre-construction, foundations, structural framing, MEP rough-in, building envelope, interior finishes, closeout and handover',
        caption: 'Inspect at each phase before the work moves behind the next trade.',
      },
      {
        type: 'video',
        src: '/images/detection.webm',
        poster: '/images/detection-poster.webp',
        alt: 'AI defect detection overlay on structural imagery',
        caption: 'AI-assisted defect detection shows how visual checks can support routine inspections.',
      },
      {
        type: 'image',
        src: '/images/landscapeconstruction.webp',
        alt: 'Workers inspecting structural framing inside a building',
        caption: 'Phase checkpoints help teams inspect framing before cover-up.',
      },
      {
        type: 'image',
        src: '/images/facility.webp',
        alt: 'Inspector reviewing overhead building services',
        caption: 'Check MEP and ceiling work before it is closed in.',
      },
    ],
  },
  'ai-construction-trends-2027': {
    title: '7 AI construction trends for 2027',
    description: 'The trends covered in the article, with a look at the visual AI workflows behind them.',
    items: [
      {
        type: 'image',
        src: '/images/blog/ai-trends-2027.svg',
        alt: 'Seven AI construction trends for 2027: continuous AI QA, offline and edge AI, BIM-to-reality checks, grounded reporting, privacy-preserving safety, 360 and drone data, connected field data',
        caption: 'Practical AI trends heading into 2027.',
      },
      {
        type: 'video',
        src: '/images/detection.webm',
        poster: '/images/detection-poster.webp',
        alt: 'Frame-by-frame AI defect detection with bounding boxes',
        caption: 'Frame-by-frame detection with confidence scores points to more continuous QA workflows.',
      },
      {
        type: 'image',
        src: '/images/aidefectimage.webp',
        alt: 'AI bounding boxes marking a defect on a construction surface',
        caption: 'AI-assisted defect screening keeps a human reviewer in the loop.',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Project dashboard on a laptop',
        caption: 'Connected dashboards turn field captures into trackable project records.',
      },
    ],
  },
  'construction-daily-report-guide': {
    title: 'Daily report in practice',
    description: 'A repeatable structure for field reporting, backed by photos and project context.',
    items: [
      {
        type: 'image',
        src: '/images/blog/construction-daily-report-guide.svg',
        alt: 'Daily report workflow: Log site conditions, Record work performed, Capture photos & issues, Note delays & changes, Publish & archive',
        caption: 'From field observations to a reliable, searchable project record',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Construction crew working on a jobsite',
        caption: 'Record what crews completed and where work progressed.',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Project team reviewing drawings and project data on a monitor',
        caption: 'Cross-check reported progress against the current drawing set.',
      },
      {
        type: 'image',
        src: '/images/facility.webp',
        alt: 'Inspector checking overhead work from scaffolding',
        caption: 'Attach photo evidence while site conditions are still visible.',
      },
    ],
  },
  'construction-inspection-software-pricing': {
    title: 'Understanding software value',
    description: 'Where field software pays for itself: faster checks, fewer repeat visits, and clearer records.',
    items: [
      {
        type: 'image',
        src: '/images/blog/construction-inspection-software-pricing.svg',
        alt: 'What drives inspection software pricing: Seat or project pricing, Platform & modules, Onboarding & training, Storage & media, Integrations & API, Hidden costs, ROI calculation',
        caption: 'The cost factors behind 2026 quotes and how to compare them',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Architectural CAD model displayed on a monitor',
        caption: 'Compare platform capabilities against the workflows your team actually uses.',
      },
      {
        type: 'image',
        src: '/images/aidefectimage.webp',
        alt: 'AI bounding boxes marking a defect on a construction surface',
        caption: 'AI-assisted screening reduces repeat site walks and manual reporting time.',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Construction crew working on a jobsite',
        caption: 'Pilot pricing assumptions on a live project before committing to a rollout.',
      },
    ],
  },
  'best-construction-inspection-software': {
    title: 'What to look for during evaluation',
    description: 'Visual checks, mobile capture, and connected records to test during a pilot.',
    items: [
      {
        type: 'image',
        src: '/images/blog/best-construction-inspection-software.svg',
        alt: 'Comparing inspection software in 2026: AI defect detection, Offline field capture, Punch lists & tasks, 360 & drone support, Reporting & exports, Integrations, Run a real pilot',
        caption: 'The capabilities that separate field-ready tools from digital clipboards',
      },
      {
        type: 'image',
        src: '/images/aidefectimage.webp',
        alt: 'AI bounding boxes marking a defect on a construction surface',
        caption: 'Test whether defect flags are reviewable and grounded in source photos.',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Architectural CAD model displayed on a monitor',
        caption: 'Verify that field captures stay connected to plans and project records.',
      },
      {
        type: 'image',
        src: '/images/playstore-mockup.webp',
        alt: 'SpaceCapture app listing shown on a smartphone',
        caption: 'Check the mobile experience your crews will use every day.',
      },
    ],
  },
  'ai-in-construction': {
    title: 'AI across the project lifecycle',
    description: 'From visual screening on site to reviewable, source-linked reports.',
    items: [
      {
        type: 'image',
        src: '/images/blog/ai-in-construction.svg',
        alt: 'How AI fits into construction: Capture site reality, Detect & classify, Route to an owner, Verify the fix, Feed the record',
        caption: 'A practical loop from site capture to verified closeout',
      },
      {
        type: 'image',
        src: '/images/aidefectimage.webp',
        alt: 'AI bounding boxes marking a defect on a construction surface',
        caption: 'Visual AI surfaces candidate issues for a person to confirm.',
      },
      {
        type: 'video',
        src: '/images/detection.webm',
        poster: '/images/detection-poster.webp',
        alt: 'AI defect detection overlay on structural imagery',
        caption: 'AI-assisted defect detection shows how visual checks support routine inspections.',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Architectural CAD model displayed on a monitor',
        caption: 'Connected dashboards turn captures into trackable project records.',
      },
    ],
  },
  'ai-vs-manual-inspections': {
    title: 'Two ways to inspect the work',
    description: 'How visual AI complements a traditional inspection walk-down.',
    items: [
      {
        type: 'image',
        src: '/images/blog/ai-vs-manual-inspections.svg',
        alt: 'AI-assisted vs. manual inspections: Manual inspections versus AI-assisted inspections',
        caption: 'Speed, coverage, cost, and what each approach is good at',
      },
      {
        type: 'image',
        src: '/images/aidefectimage.webp',
        alt: 'AI bounding boxes marking a defect on a construction surface',
        caption: 'Automated flags give reviewers a starting point for each capture.',
      },
      {
        type: 'image',
        src: '/images/facility.webp',
        alt: 'Inspector checking overhead work from scaffolding',
        caption: 'Inspectors still verify conditions in the field and confirm severity.',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Architectural CAD model displayed on a monitor',
        caption: 'Review findings alongside plans and project data before closing items.',
      },
    ],
  },
  'ai-in-defect-detection': {
    title: 'Defect detection in practice',
    description: 'Mobile capture, visual flags, and the evidence trail that closes each item.',
    items: [
      {
        type: 'image',
        src: '/images/blog/ai-in-defect-detection.svg',
        alt: 'AI defect detection in the field: Capture on mobile, Analyze offline first, Flag & locate, Review & assign, Close with proof',
        caption: 'A fast, offline-first UI built around how crews actually work',
      },
      {
        type: 'image',
        src: '/images/aidefectimage.webp',
        alt: 'AI bounding boxes marking a defect on a construction surface',
        caption: 'AI bounding boxes highlight candidate defects for review.',
      },
      {
        type: 'video',
        src: '/images/detection.webm',
        poster: '/images/detection-poster.webp',
        alt: 'Frame-by-frame AI defect detection',
        caption: 'Watch detection overlays flag issues frame by frame.',
      },
      {
        type: 'image',
        src: '/images/playstore-mockup.webp',
        alt: 'SpaceCapture app listing shown on a smartphone',
        caption: 'Capture, review, and assign issues from a mobile-first interface.',
      },
    ],
  },
  'computer-vision-risk': {
    title: 'Seeing risk before it becomes an incident',
    description: 'Visual monitoring and documentation supporting safer job sites.',
    items: [
      {
        type: 'image',
        src: '/images/blog/computer-vision-risk.svg',
        alt: 'Proactive safety with computer vision: Monitor high-risk zones, Detect hazards early, Alert the right people, Log near misses, Review & prevent',
        caption: 'Spot hazards in real time and log near misses before incidents happen',
      },
      {
        type: 'image',
        src: '/images/hero.webp',
        alt: 'Red safety hard hat on a construction site',
        caption: 'PPE and site safety start with consistent field standards.',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Construction crew working on a jobsite',
        caption: 'Active zones and access paths benefit from routine visual checks.',
      },
      {
        type: 'image',
        src: '/images/aidefectimage.webp',
        alt: 'AI bounding boxes marking a defect on a construction surface',
        caption: 'Visual flags can highlight housekeeping and access hazards.',
      },
    ],
  },
  'reduce-rework-ai-case-study': {
    title: 'Before and after visual context',
    description: 'Site conditions, AI-assisted flags, and the review workflow behind the results.',
    items: [
      {
        type: 'image',
        src: '/images/blog/reduce-rework-ai-case-study.svg',
        alt: 'From unmanaged site to AI-organized: Map the zones, Capture continuously, Flag blocked access, Assign fast cleanup, Verify & measure',
        caption: 'How continuous visual detection cut rework on a high-rise project',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Busy construction site with materials and crews',
        caption: 'Unmanaged laydown and clutter make access paths hard to keep clear.',
      },
      {
        type: 'image',
        src: '/images/facility.webp',
        alt: 'Inspector reviewing overhead building work',
        caption: 'Routine checks verify that corrected areas stay accessible and safe.',
      },
      {
        type: 'image',
        src: '/images/aidefectimage.webp',
        alt: 'AI bounding boxes marking a defect on a construction surface',
        caption: 'Visual flags help teams prioritize the issues that cause rework.',
      },
    ],
  },
  'end-of-manual-punch-lists': {
    title: 'AI-driven closeout workflow',
    description: 'Turning site captures into assigned, verified punch items before handover.',
    items: [
      {
        type: 'image',
        src: '/images/blog/end-of-manual-punch-lists.svg',
        alt: 'From manual punch walks to AI closeout: Capture as work progresses, Auto-generate items, Assign with detail, Verify the fix, Close by area',
        caption: 'Replace the end-of-project scramble with continuous quality intelligence',
      },
      {
        type: 'image',
        src: '/images/aidefectimage.webp',
        alt: 'AI bounding boxes marking a defect on a construction surface',
        caption: 'Candidate punch items are flagged from visual captures.',
      },
      {
        type: 'video',
        src: '/images/detection.webm',
        poster: '/images/detection-poster.webp',
        alt: 'AI defect detection overlay on structural imagery',
        caption: 'AI-assisted defect detection shows how visual checks support routine inspections.',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Construction crew working on a jobsite',
        caption: 'Rolling checks keep punch lists short as each area is finished.',
      },
    ],
  },
  'digital-punch-list-workflow': {
    title: 'Punch list execution in the field',
    description: 'Location-linked issues, photo proof, and clear ownership through handover.',
    items: [
      {
        type: 'image',
        src: '/images/blog/digital-punch-list-workflow.svg',
        alt: 'Digital punch list workflow: Run rolling lists, Pin to plans & 360, Require photo proof, Assign clear ownership, Track live status',
        caption: 'Six practices that turn closeout into a controlled process',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Construction drawings and digital plans on a monitor',
        caption: 'Pin punch items to the plans and locations crews work from.',
      },
      {
        type: 'image',
        src: '/images/landscapeconstruction.webp',
        alt: 'Workers framing a building interior',
        caption: 'Inspect finished areas before they are handed over to the next trade.',
      },
      {
        type: 'image',
        src: '/images/facility.webp',
        alt: 'Inspector checking overhead work from scaffolding',
        caption: 'Close ceiling and overhead items with verified before-and-after photos.',
      },
    ],
  },
  'end-of-digital-paper': {
    title: 'From digital forms to active verification',
    description: 'Visual capture, automated screening, and reviewable field records.',
    items: [
      {
        type: 'image',
        src: '/images/blog/end-of-digital-paper.svg',
        alt: 'Passive digital paper vs. active AI: Passive digital paper versus Active AI in field operations',
        caption: 'Why forms alone do not change what happens on a job site',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Architectural CAD model displayed on a monitor',
        caption: 'Connected project data replaces isolated form submissions.',
      },
      {
        type: 'image',
        src: '/images/aidefectimage.webp',
        alt: 'AI bounding boxes marking a defect on a construction surface',
        caption: 'Active AI screens captures instead of waiting for manual review.',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Construction crew working on a jobsite',
        caption: 'Field teams act on findings while the work is still open.',
      },
    ],
  },
  'predictive-maintenance': {
    title: 'Condition-based field maintenance',
    description: 'Industrial equipment signals and the field workflow that acts on them.',
    items: [
      {
        type: 'image',
        src: '/images/blog/predictive-maintenance.svg',
        alt: 'Predictive maintenance loop: Collect telemetry, Spot degradation, Schedule the repair, Complete field work, Update the asset record',
        caption: 'Service equipment based on condition instead of the calendar',
      },
      {
        type: 'image',
        src: '/images/manufac.webp',
        alt: 'Robotic arms on an automated industrial assembly line',
        caption: 'Telemetry from active equipment highlights early signs of wear.',
      },
      {
        type: 'image',
        src: '/images/manu.webp',
        alt: 'Automated industrial production line inside a facility',
        caption: 'Planned service windows keep production lines and fleets running.',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Architectural CAD model displayed on a monitor',
        caption: 'Maintenance history and reports stay tied to each asset.',
      },
    ],
  },
  'subcontractor-safety-ai': {
    title: 'Subcontractor safety in practice',
    description: 'Consistent PPE checks and documented follow-up across trades.',
    items: [
      {
        type: 'image',
        src: '/images/blog/subcontractor-safety-ai.svg',
        alt: 'AI safety compliance for subcontractors: Verify credentials, Screen PPE visually, Flag non-compliance, Route to the sub lead, Document closeout',
        caption: 'Verify PPE and credentials across every crew on site',
      },
      {
        type: 'image',
        src: '/images/hero.webp',
        alt: 'Red safety hard hat on a construction site',
        caption: 'Hard hat and PPE are the baseline for every crew on site.',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Construction crew working on a jobsite',
        caption: 'Visual checks help supervisors cover active work zones consistently.',
      },
      {
        type: 'image',
        src: '/images/aidefectimage.webp',
        alt: 'AI bounding boxes marking a defect on a construction surface',
        caption: 'Flagged issues stay linked to source images and correction records.',
      },
    ],
  },
  'subcontractor-accountability-tips': {
    title: 'Documenting subcontractor performance',
    description: 'Field evidence that makes progress and corrections clear to every trade.',
    items: [
      {
        type: 'image',
        src: '/images/blog/subcontractor-accountability-tips.svg',
        alt: 'Objective subcontractor accountability: Set clear scope, Capture visual proof, Share live status, Assign corrections, Review on records',
        caption: 'Use visual records and clear ownership instead of end-of-week disputes',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Construction crew working on a jobsite',
        caption: 'Share clear area assignments and visual progress with each trade.',
      },
      {
        type: 'image',
        src: '/images/landscapeconstruction.webp',
        alt: 'Workers framing a building interior',
        caption: 'Document installed work before the next crew covers it.',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Architectural CAD model displayed on a monitor',
        caption: 'Project dashboards keep status and evidence in one place.',
      },
    ],
  },
  'field-service-automation-benefits': {
    title: 'Automated field dispatch',
    description: 'Mobile capture and connected records that keep dispatch and crews aligned.',
    items: [
      {
        type: 'image',
        src: '/images/blog/field-service-automation-benefits.svg',
        alt: '5 ways automation transforms dispatch: Skill-based assignment, Route optimization, Real-time adaptability, Automated updates, Less admin burnout, Visual job records, Measurable results',
        caption: 'Less windshield time, faster response, and calmer field operations',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Architectural CAD model displayed on a monitor',
        caption: 'Live dashboards give dispatchers an accurate view of field status.',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Construction crew working on a jobsite',
        caption: 'Crews receive clear assignments with the context needed on site.',
      },
      {
        type: 'image',
        src: '/images/facility.webp',
        alt: 'Inspector checking overhead work from scaffolding',
        caption: 'Photo proof and sign-off close each job without follow-up paperwork.',
      },
    ],
  },
  'real-time-progress-tracking': {
    title: 'Progress you can verify',
    description: 'Mobile capture and visual screening that keep status current.',
    items: [
      {
        type: 'image',
        src: '/images/blog/real-time-progress-tracking.svg',
        alt: 'Real-time progress vs. daily logs: Traditional daily logs versus Real-time progress capture',
        caption: 'Replace opinion-based percent complete with visual evidence',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Construction crew working on a jobsite',
        caption: 'Capture installed work while crews are still on the area.',
      },
      {
        type: 'video',
        src: '/videos/hero-phone.mp4',
        poster: '/images/hero-poster.jpg',
        alt: 'SpaceCapture mobile app capture walkthrough',
        caption: 'Mobile capture walkthrough: record site evidence in the field and keep it linked to the project.',
      },
      {
        type: 'image',
        src: '/images/aidefectimage.webp',
        alt: 'AI bounding boxes marking a defect on a construction surface',
        caption: 'Visual screening highlights gaps between planned and installed work.',
      },
    ],
  },
  'mobile-field-service-apps': {
    title: 'Mobile-first field capture',
    description: 'The app experience and field conditions that shape feature priorities.',
    items: [
      {
        type: 'image',
        src: '/images/blog/mobile-field-service-apps.svg',
        alt: 'Features that matter in mobile field apps: Robust offline mode, Digital signatures, Voice-to-text input, Asset history, Annotated capture, GPS & geofencing, Glove-friendly UI, Back-office sync',
        caption: 'What to check before rolling an app out to your crews',
      },
      {
        type: 'image',
        src: '/images/playstore-mockup.webp',
        alt: 'SpaceCapture app listing shown on a smartphone',
        caption: 'SpaceCapture mobile app available on Google Play.',
      },
      {
        type: 'video',
        src: '/videos/hero-phone.mp4',
        poster: '/images/hero-poster.jpg',
        alt: 'SpaceCapture mobile app capture walkthrough',
        caption: 'Mobile capture walkthrough: record site evidence in the field and keep it linked to the project.',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Construction crew working on a jobsite',
        caption: 'Fast capture and clear labels matter when crews work with gloves on.',
      },
    ],
  },
  'drone-defect-detection': {
    title: 'Aerial inspection and visual AI',
    description: 'Screening high-reach surfaces and connecting findings to the project record.',
    items: [
      {
        type: 'image',
        src: '/images/blog/drone-defect-detection.svg',
        alt: 'Drone + AI defect detection: Plan the flight, Capture imagery, Run AI screening, Review & map, Dispatch & verify',
        caption: 'From aerial data overload to actionable digital twin',
      },
      {
        type: 'image',
        src: '/images/aidefectimage.webp',
        alt: 'AI bounding boxes marking a defect on a construction surface',
        caption: 'Automated visual flags help reviewers triage large image sets.',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Architectural CAD model displayed on a monitor',
        caption: 'Map findings against plans and models to locate each defect.',
      },
      {
        type: 'image',
        src: '/images/facility.webp',
        alt: 'Inspector checking overhead work from scaffolding',
        caption: 'Ground teams verify and repair hard-to-reach issues safely.',
      },
    ],
  },
  'bim-reality-comparison': {
    title: 'Comparing model to site',
    description: 'From design drawings and CAD models to field verification.',
    items: [
      {
        type: 'image',
        src: '/images/blog/bim-reality-comparison.svg',
        alt: 'BIM-to-reality comparison: Publish the model, Capture reality, Align the views, Detect deviations, Resolve early',
        caption: 'Catch as-built deviations while they are still cheap to correct',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Building information model shown on a monitor',
        caption: 'Start from the current approved model and drawing set.',
      },
      {
        type: 'image',
        src: '/images/aidefectimage.webp',
        alt: 'AI bounding boxes marking a defect on a construction surface',
        caption: 'Visual comparison highlights where installed work deviates.',
      },
      {
        type: 'image',
        src: '/images/landscapeconstruction.webp',
        alt: 'Workers framing a building interior',
        caption: 'Verify framing and installations before they are covered.',
      },
    ],
  },
  'ai-insurance-claims': {
    title: 'Building a visual evidence trail',
    description: 'Time-stamped site documentation that supports faster claim resolution.',
    items: [
      {
        type: 'image',
        src: '/images/blog/ai-insurance-claims.svg',
        alt: 'Evidence-ready claims workflow: Document baseline, Capture incidents, Organize evidence, Share a clear record, Close with less friction',
        caption: 'Settle construction claims faster with grounded visual records',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Construction crew working on a jobsite',
        caption: 'Baseline and progress photos document conditions over time.',
      },
      {
        type: 'image',
        src: '/images/aidefectimage.webp',
        alt: 'AI bounding boxes marking a defect on a construction surface',
        caption: 'Linked visual findings give reviewers a traceable source.',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Architectural CAD model displayed on a monitor',
        caption: 'Keep reports, drawings, and evidence in one searchable record.',
      },
    ],
  },
  'optimizing-material-usage': {
    title: 'Materials and field consumption',
    description: 'Linking site activity to ordering, delivery, and waste reduction.',
    items: [
      {
        type: 'image',
        src: '/images/blog/optimizing-material-usage.svg',
        alt: 'Field intelligence for material usage: Track deliveries, Log consumption, Spot waste patterns, Time just-in-time, Improve procurement',
        caption: 'Connect deliveries, consumption, and waste to real site activity',
      },
      {
        type: 'image',
        src: '/images/InspectionSoftware.webp',
        alt: 'Circular saw resting on a cut length of lumber',
        caption: 'Track how materials are cut, installed, and wasted on site.',
      },
      {
        type: 'image',
        src: '/images/manu.webp',
        alt: 'Automated industrial production line inside a facility',
        caption: 'Better demand signals reduce excess inventory and storage needs.',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Construction crew working on a jobsite',
        caption: 'Cleaner laydown areas follow more accurate material planning.',
      },
    ],
  },
  'remote-inspections-360': {
    title: 'Remote inspection in practice',
    description: 'Immersive captures and mobile walkthroughs for distributed teams.',
    items: [
      {
        type: 'image',
        src: '/images/blog/remote-inspections-360.svg',
        alt: '360-degree remote inspection: Capture the space, Share a virtual visit, Review together, Connect AI context, Decide & close',
        caption: 'Bring the job site to every stakeholder without travel',
      },
      {
        type: 'image',
        src: '/images/facility.webp',
        alt: 'Inspector checking overhead work from scaffolding',
        caption: '360 capture lets remote reviewers inspect overhead and tight spaces.',
      },
      {
        type: 'video',
        src: '/videos/hero-phone.mp4',
        poster: '/images/hero-poster.jpg',
        alt: 'SpaceCapture mobile app capture walkthrough',
        caption: 'Mobile capture walkthrough: record site evidence in the field and keep it linked to the project.',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Architectural CAD model displayed on a monitor',
        caption: 'Review findings alongside plans without an extra site visit.',
      },
    ],
  },
  'remote-site-monitoring-guide': {
    title: 'Monitoring from a distance',
    description: 'Visual signals and connected records that support multi-site leadership.',
    items: [
      {
        type: 'image',
        src: '/images/blog/remote-site-monitoring-guide.svg',
        alt: 'Multi-site remote monitoring: Set up coverage, Define key signals, Review exceptions, Coordinate locally, Report across sites',
        caption: 'How managers keep visibility across active projects',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Construction crew working on a jobsite',
        caption: 'Remote checks keep progress and site conditions visible.',
      },
      {
        type: 'image',
        src: '/images/hero.webp',
        alt: 'Red safety hard hat on a construction site',
        caption: 'Safety standards stay consistent across every managed site.',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Architectural CAD model displayed on a monitor',
        caption: 'Portfolio dashboards bring multiple projects into one view.',
      },
    ],
  },
  'spacecapture-playstore-launch': {
    title: 'The Android field app',
    description: 'A first look at the mobile experience now available on Google Play.',
    items: [
      {
        type: 'image',
        src: '/images/blog/spacecapture-playstore-launch.svg',
        alt: 'SpaceCapture on Google Play: Mobile-first capture, Offline field mode, AI defect detection, Punch lists & tasks, Daily reports, Linked evidence, Built for job sites',
        caption: 'Field capture, AI detection, and punch lists in your pocket',
      },
      {
        type: 'image',
        src: '/images/playstore-mockup.webp',
        alt: 'SpaceCapture app listing shown on a smartphone',
        caption: 'SpaceCapture app listing on Google Play.',
      },
      {
        type: 'video',
        src: '/videos/hero-phone.mp4',
        poster: '/images/hero-poster.jpg',
        alt: 'SpaceCapture mobile app capture walkthrough',
        caption: 'Mobile capture walkthrough: record site evidence in the field and keep it linked to the project.',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Construction crew working on a jobsite',
        caption: 'Field teams capture progress and issues while work is in progress.',
      },
    ],
  },
  'best-ui-experience-spacecapture': {
    title: 'Inside the SpaceCapture UI',
    description: 'How the mobile experience keeps field capture fast and dependable.',
    items: [
      {
        type: 'image',
        src: '/images/blog/best-ui-experience-spacecapture.svg',
        alt: 'A field-first UI experience: Fast capture, Offline-first, Glove-friendly control, Visual context, Instant defect flags, Clear task status, Clean sync',
        caption: 'Clutter-free design built for speed, accuracy, and offline work',
      },
      {
        type: 'image',
        src: '/images/playstore-mockup.webp',
        alt: 'SpaceCapture app listing shown on a smartphone',
        caption: 'SpaceCapture app listing shown on a smartphone.',
      },
      {
        type: 'video',
        src: '/videos/hero-phone.mp4',
        poster: '/images/hero-poster.jpg',
        alt: 'SpaceCapture mobile app capture walkthrough',
        caption: 'Mobile capture walkthrough: record site evidence in the field and keep it linked to the project.',
      },
      {
        type: 'image',
        src: '/images/aidefectimage.webp',
        alt: 'AI bounding boxes marking a defect on a construction surface',
        caption: 'AI suggestions appear alongside the captured image for quick review.',
      },
    ],
  },
  'spacecapture-vs-plangrid': {
    title: 'Field inspection side by side',
    description: 'Visual capture, AI screening, and the mobile tools used on site.',
    items: [
      {
        type: 'image',
        src: '/images/blog/spacecapture-vs-plangrid.svg',
        alt: 'SpaceCapture vs. PlanGrid: PlanGrid versus SpaceCapture',
        caption: 'Document access versus AI-assisted field execution',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Architectural CAD model displayed on a monitor',
        caption: 'Drawings and plans remain the baseline for field comparisons.',
      },
      {
        type: 'image',
        src: '/images/aidefectimage.webp',
        alt: 'AI bounding boxes marking a defect on a construction surface',
        caption: 'Visual AI adds automated screening to the inspection workflow.',
      },
      {
        type: 'image',
        src: '/images/playstore-mockup.webp',
        alt: 'SpaceCapture app listing shown on a smartphone',
        caption: 'Mobile-first capture puts the field workflow in one app.',
      },
    ],
  },
  'geofencing-construction-sites': {
    title: 'Site boundaries and accountability',
    description: 'Location-aware records supporting safer, better-documented sites.',
    items: [
      {
        type: 'image',
        src: '/images/blog/geofencing-construction-sites.svg',
        alt: 'Geofencing a construction site: Draw the perimeter, Clock crews accurately, Protect safety, Code labor by zone, Resolve disputes fast',
        caption: 'A virtual perimeter for time, safety, and cost accuracy',
      },
      {
        type: 'image',
        src: '/images/hero.webp',
        alt: 'Red safety hard hat on a construction site',
        caption: 'Site access and safety standards start at the perimeter.',
      },
      {
        type: 'image',
        src: '/images/construction.webp',
        alt: 'Construction crew working on a jobsite',
        caption: 'Zone-based check-ins keep crew time and cost coding accurate.',
      },
      {
        type: 'image',
        src: '/images/aidetection.webp',
        alt: 'Architectural CAD model displayed on a monitor',
        caption: 'Location-linked records make reports easier to verify.',
      },
    ],
  },
};

export const articleImages: Record<string, string> = {
  'construction-daily-report-guide': '/images/construction.webp',
  'construction-inspection-checklist': '/images/InspectionSoftware.webp',
  'construction-inspection-software-pricing': '/images/real.webp',
  'construction-rfi-guide': '/images/aidetection.webp',
  'construction-change-order-guide': '/images/construction.webp',
  'construction-quality-control-plan': '/images/InspectionSoftware.webp',
  'construction-photo-documentation': '/images/facility.webp',
  'best-construction-inspection-software': '/images/aidetection.webp',
  'ai-construction-trends-2027': '/images/aidefectimage.webp',
  'ai-in-construction': '/images/manu.webp',
  'ai-vs-manual-inspections': '/images/facility.webp',
  'ai-in-defect-detection': '/images/aidefectimage.webp',
  'computer-vision-risk': '/images/hero.webp',
  'reduce-rework-ai-case-study': '/images/landscapeconstruction.webp',
  'end-of-manual-punch-lists': '/images/InspectionSoftware.webp',
  'digital-punch-list-workflow': '/images/construction.webp',
  'end-of-digital-paper': '/images/aidetection.webp',
  'predictive-maintenance': '/images/manufac.webp',
  'subcontractor-safety-ai': '/images/hero.webp',
  'subcontractor-accountability-tips': '/images/facility.webp',
  'field-service-automation-benefits': '/images/fleet.webp',
  'real-time-progress-tracking': '/images/construction.webp',
  'mobile-field-service-apps': '/images/tele.webp',
  'drone-defect-detection': '/images/real.webp',
  'bim-reality-comparison': '/images/landscapeconstruction.webp',
  'ai-insurance-claims': '/images/aidefectimage.webp',
  'optimizing-material-usage': '/images/manu.webp',
  'remote-inspections-360': '/images/facility.webp',
  'remote-site-monitoring-guide': '/images/utilities.webp',
  'spacecapture-playstore-launch': '/images/playstore-mockup.webp',
  'best-ui-experience-spacecapture': '/images/aidetection.webp',
  'spacecapture-vs-plangrid': '/images/InspectionSoftware.webp',
  'geofencing-construction-sites': '/images/fleet.webp',
  'reduce-rework-computer-vision': '/images/aidefectimage.webp',
  'ai-vs-manual-review': '/images/facility.webp',
  'daily-report-best-practices': '/images/construction.webp',
  'safety-compliance-guide': '/images/hero.webp',
  'inspection-software-comparison': '/images/InspectionSoftware.webp',
  'ai-defect-detection-guide': '/images/aidefectimage.webp',
  'material-procurement-ai': '/images/manufac.webp',
  'remote-jobsite-monitoring': '/images/utilities.webp',
  'drone-site-survey': '/images/real.webp',
  'bim-integration-guide': '/images/landscapeconstruction.webp',
  'project-management-basics': '/images/construction.webp',
  'cost-reduction-strategies': '/images/manu.webp',
  'safety-culture-framework': '/images/hero.webp',
  'worker-productivity-ai': '/images/facility.webp',
  'client-communication-templates': '/images/aidetection.webp',
  'change-order-management': '/images/InspectionSoftware.webp',
  'schedule-optimization': '/images/fleet.webp',
  'quality-control-methods': '/images/aidefectimage.webp',
  'subcontractor-onboarding': '/images/construction.webp',
  'material-tracking-system': '/images/manufac.webp',
};

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'construction-rfi-guide',
    title: 'Construction RFIs: How to Write, Track, and Close Them',
    excerpt: 'Learn what belongs in a construction RFI, how to build a clear review workflow, and how to track responses through field implementation.',
    category: 'Project Management',
    date: 'Dec 28, 2026',
    image: articleImages['construction-rfi-guide']
  },
  {
    slug: 'construction-change-order-guide',
    title: 'Construction Change Orders: A Practical Process and Checklist',
    excerpt: 'Build a reliable change order process with clear scope, cost and schedule records, approvals, and a current change log.',
    category: 'Project Management',
    date: 'Dec 28, 2026',
    image: articleImages['construction-change-order-guide']
  },
  {
    slug: 'construction-quality-control-plan',
    title: 'How to Build a Construction Quality Control Plan',
    excerpt: 'Create a project quality control plan with responsibilities, inspection points, records, corrective actions, and closeout steps.',
    category: 'Quality Control',
    date: 'Dec 28, 2026',
    image: articleImages['construction-quality-control-plan']
  },
  {
    slug: 'construction-photo-documentation',
    title: 'Construction Photo Documentation: A Field Guide',
    excerpt: 'Use a consistent jobsite photo workflow to document progress, concealed work, defects, changes, and closeout conditions.',
    category: 'Documentation',
    date: 'Dec 28, 2026',
    image: articleImages['construction-photo-documentation']
  },
  {
    slug: 'construction-daily-report-guide',
    title: 'Construction Daily Reports: What to Include + Free Template',
    excerpt: 'Learn what to include in a construction daily report, why it matters for delay claims, payments, and safety, plus a proven report structure and template.',
    category: 'Project Management',
    date: 'Dec 28, 2026',
    image: articleImages['construction-daily-report-guide']
  },
  {
    slug: 'construction-inspection-checklist',
    title: 'Construction Inspection Checklist: 50+ Items for Every Project Phase',
    excerpt: 'Use this phase-by-phase construction inspection checklist to verify site prep, foundations, framing, MEP rough-in, envelope, finishes, and closeout.',
    category: 'Inspection Software',
    date: 'Dec 27, 2026',
    image: articleImages['construction-inspection-checklist']
  },
  {
    slug: 'construction-inspection-software-pricing',
    title: 'How Much Does Construction Inspection Software Cost in 2026?',
    excerpt: 'A transparent breakdown of inspection software pricing models, typical ranges, hidden costs, and a simple ROI formula to justify the investment.',
    category: "Buyer's Guide",
    date: 'Dec 26, 2026',
    image: articleImages['construction-inspection-software-pricing']
  },
  {
    slug: 'best-construction-inspection-software',
    title: '10 Best Construction Inspection Software in 2026 (Ranked & Compared)',
    excerpt: 'Compare the best construction inspection software for AI defect detection, offline inspections, punch lists, 360° capture, and reporting.',
    category: "Buyer's Guide",
    date: 'Dec 24, 2026',
    image: articleImages['best-construction-inspection-software']
  },
  {
    slug: 'ai-construction-trends-2027',
    title: '7 AI Construction Trends to Watch in 2027',
    excerpt: 'From offline computer vision to grounded reporting and reality-capture QA, explore the practical AI trends shaping construction in 2027.',
    category: 'AI in Construction',
    date: 'Dec 22, 2026',
    image: articleImages['ai-construction-trends-2027']
  },
  {
    slug: 'ai-in-construction',
    title: 'AI in Construction: The Complete Guide',
    excerpt: 'A comprehensive overview of how artificial intelligence is transforming construction workflows, safety, and quality control.',
    category: 'AI in Construction',
    date: 'Nov 10, 2024',
    image: articleImages['ai-in-construction']
  },
  {
    slug: 'ai-vs-manual-inspections',
    title: 'AI vs. Manual Inspections in Construction: A Detailed Cost Comparison',
    excerpt: 'Compare the speed, accuracy, and cost of AI-powered inspections against traditional manual inspection processes.',
    category: 'AI in Construction',
    date: 'Nov 12, 2024',
    image: articleImages['ai-vs-manual-inspections']
  },
  {
    slug: 'ai-in-defect-detection',
    title: 'AI Defect Detection with Best UI Experience',
    excerpt: 'Explore how AI-powered defect detection in SpaceCapture identifies site issues instantly using image recognition.',
    category: 'AI Defect Detection',
    date: 'Oct 28, 2024',
    image: articleImages['ai-in-defect-detection']
  },
  {
    slug: 'computer-vision-risk',
    title: 'How Computer Vision Reduces Jobsite Risk and Improves Safety',
    excerpt: 'Learn how computer vision models monitor job sites in real time to identify hazards before incidents occur.',
    category: 'Safety',
    date: 'Oct 12, 2024',
    image: articleImages['computer-vision-risk']
  },
  {
    slug: 'reduce-rework-ai-case-study',
    title: 'How Vertex Builders Reduced Site Rework by 40% using AI Detection',
    excerpt: 'See the Before & After. Discover how real-time AI monitoring transformed a chaotic worksite into a model of efficiency.',
    category: 'Case Study',
    date: 'Oct 20, 2024',
    image: articleImages['reduce-rework-ai-case-study']
  },
  {
    slug: 'end-of-manual-punch-lists',
    title: 'The End of Manual Punch Lists: How AI Automation Is Transforming Construction Closeout',
    excerpt: 'Replace clipboards with Mobile Field Software. AI auto-generates punch lists from site photos and assigns tasks.',
    category: 'Inspection Software',
    date: 'Oct 08, 2024',
    image: articleImages['end-of-manual-punch-lists']
  },
  {
    slug: 'digital-punch-list-workflow',
    title: 'Mastering the Digital Punch List Workflow in Construction',
    excerpt: 'Learn how digital punch lists streamline closeout workflows, reduce rework, and improve handover quality.',
    category: 'Inspection Software',
    date: 'Nov 14, 2024',
    image: articleImages['digital-punch-list-workflow']
  },
  {
    slug: 'end-of-digital-paper',
    title: 'The End of Digital Paper: A Manifesto for Active AI in Field Operations',
    excerpt: 'Why digital forms alone fail modern field teams and how AI-powered visual verification delivers real results.',
    category: 'Inspection Software',
    date: 'Nov 22, 2024',
    image: articleImages['end-of-digital-paper']
  },
  {
    slug: 'predictive-maintenance',
    title: 'How Apex Construction Reduced Inspection Time by 40% with AI Predictive Maintenance',
    excerpt: 'Prevent downtime with our Maintenance Field Module. AI parses telemetry to schedule field repairs automatically.',
    category: 'Maintenance Module',
    date: 'Sep 28, 2024',
    image: articleImages['predictive-maintenance']
  },
  {
    slug: 'subcontractor-safety-ai',
    title: 'AI-Powered Safety Compliance for Subcontractors in Construction',
    excerpt: 'Manage team compliance. The Task Field Software verifies PPE and certifications for every subcontractor on site.',
    category: 'Safety',
    date: 'Sep 02, 2024',
    image: articleImages['subcontractor-safety-ai']
  },
  {
    slug: 'subcontractor-accountability-tips',
    title: 'Improving Subcontractor Accountability with Digital Tools',
    excerpt: 'Improve subcontractor accountability with clear documentation, automated check-ins, and visual proof of work.',
    category: 'Task Software',
    date: 'Nov 30, 2024',
    image: articleImages['subcontractor-accountability-tips']
  },
  {
    slug: 'field-service-automation-benefits',
    title: '5 Ways Automation Transforms Construction Dispatch and Field Management',
    excerpt: 'Explore the measurable benefits of automating field service operations, from cost savings to faster response times.',
    category: 'Task Software',
    date: 'Nov 20, 2024',
    image: articleImages['field-service-automation-benefits']
  },
  {
    slug: 'real-time-progress-tracking',
    title: 'Real-Time Progress Tracking vs. Traditional Daily Logs',
    excerpt: 'Track installation status from your phone. Our Mobile Field Software validates schedule progress against the model.',
    category: 'Mobile App',
    date: 'Aug 20, 2024',
    image: articleImages['real-time-progress-tracking']
  },
  {
    slug: 'mobile-field-service-apps',
    title: 'Essential Features to Look for in Mobile Field Service Apps for Construction',
    excerpt: 'Everything you need to know about choosing, deploying, and maximizing mobile field service apps for your team.',
    category: 'Mobile App',
    date: 'Nov 16, 2024',
    image: articleImages['mobile-field-service-apps']
  },
  {
    slug: 'drone-defect-detection',
    title: 'Automated Defect Detection with Drone Imagery in Construction',
    excerpt: 'Ingest aerial data directly into your Field Module. Automate facade and roof inspections with AI analysis.',
    category: 'Drone Module',
    date: 'Sep 15, 2024',
    image: articleImages['drone-defect-detection']
  },
  {
    slug: 'bim-reality-comparison',
    title: 'Reducing Construction Rework with BIM-to-Reality AI Comparison',
    excerpt: 'Bring BIM to the field. Compare as-built to as-designed using our Reality Capture software features.',
    category: 'BIM Module',
    date: 'Aug 10, 2024',
    image: articleImages['bim-reality-comparison']
  },
  {
    slug: 'ai-insurance-claims',
    title: 'The Role of AI in Construction Insurance Claims: Settling Faster with Visual Evidence',
    excerpt: 'Capture irrefutable evidence. Use the Field App to document incidents and speed up insurance claims.',
    category: 'Documentation',
    date: 'Jul 25, 2024',
    image: articleImages['ai-insurance-claims']
  },
  {
    slug: 'optimizing-material-usage',
    title: 'Optimizing Material Usage with Field Intelligence and AI',
    excerpt: 'Control inventory on site. AI analyzes material usage patterns to optimize procurement and reduce waste.',
    category: 'Material Module',
    date: 'Jul 12, 2024',
    image: articleImages['optimizing-material-usage']
  },
  {
    slug: 'remote-inspections-360',
    title: 'Enhancing Remote Inspections with 360-Degree AI Capture',
    excerpt: 'Inspect without travel. 360° capture capabilities integrated into the Field Inspection Software.',
    category: 'Remote Inspection',
    date: 'Jun 30, 2024',
    image: articleImages['remote-inspections-360']
  },
  {
    slug: 'remote-site-monitoring-guide',
    title: "A Manager's Guide to Remote Site Monitoring in Construction",
    excerpt: 'Learn how to monitor construction sites remotely using cameras, drones, and AI-powered analytics.',
    category: 'Remote Inspection',
    date: 'Nov 28, 2024',
    image: articleImages['remote-site-monitoring-guide']
  },
  {
    slug: 'spacecapture-playstore-launch',
    title: 'SpaceCapture App Launched on Google Play Store',
    excerpt: 'SpaceCapture is now live on the Google Play Store. Discover how the mobile-first Field Module empowers teams with AI-powered site capture and defect detection.',
    category: 'Product Launch',
    date: 'Nov 05, 2024',
    image: articleImages['spacecapture-playstore-launch']
  },
  {
    slug: 'best-ui-experience-spacecapture',
    title: 'Best UI Experience in SpaceCapture App',
    excerpt: 'Learn how SpaceCapture delivers a fast, intuitive, and clutter-free UI that helps field engineers capture defects, assign tasks, and sync data effortlessly.',
    category: 'UI/UX',
    date: 'Nov 01, 2024',
    image: articleImages['best-ui-experience-spacecapture']
  },
  {
    slug: 'spacecapture-vs-plangrid',
    title: 'SpaceCapture vs PlanGrid: Best Field Inspection Software Comparison',
    excerpt: 'Comparing SpaceCapture and PlanGrid for construction inspections, AI defect detection, offline capability, and pricing. See which solution fits your team best.',
    category: 'Comparison',
    date: 'Nov 02, 2024',
    image: articleImages['spacecapture-vs-plangrid']
  },
  {
    slug: 'geofencing-construction-sites',
    title: 'Why Geofencing Is Crucial for Large Construction Job Sites',
    excerpt: 'Learn how geofencing improves site safety, automates time tracking, and enhances equipment accountability.',
    category: 'Safety',
    date: 'Nov 18, 2024',
    image: articleImages['geofencing-construction-sites']
  }
];
