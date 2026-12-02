import ProjectShowcaseLayout from '@/components/ProjectShowcaseLayout';

export default function CueEatsProject() {
  return (
    <ProjectShowcaseLayout
      titlePrimary="CUE"
      titleAccent="EATS"
      summary="An in-house end-to-end restaurant management platform planned, architected, and built as sole developer across product planning, UI/database architecture, full-stack business logic, and role-based access control."
      techStack={['Laravel', 'Inertia.js', 'React.js', 'MySQL', 'Zod', 'RBAC']}
      highlights={[
        {
          label: 'Product planning',
          text: 'Wrote functional requirements and mapped Owner, Manager, Waiter, Cashier, and Kitchen workflows.',
        },
        {
          label: 'Architecture & design',
          text: 'Designed the system architecture, UI, and database ERDs, including purchasing and inventory.',
        },
        {
          label: 'Development',
          text: 'Built with React.js, Inertia.js, and Laravel covering business logic, APIs, dashboards, and MySQL migrations.',
        },
        {
          label: 'Modules & access',
          text: 'Organisation and inventory setup, Zod-validated forms, and RBAC across Owner, Manager, and Staff hierarchies.',
        },
        {
          label: 'Quality & iteration',
          text: 'Handled application-level testing, debugging, and continuous functionality improvements.',
        },
      ]}
      videoSrc="/images/projects/cue-vid.mp4"
      liveCardDesc="Click here for a live preview to explore the restaurant POS, inventory, and role-based workflows."
    />
  );
}
