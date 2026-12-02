import ProjectShowcaseLayout from '@/components/ProjectShowcaseLayout';

export default function FieldMateProject() {
  return (
    <ProjectShowcaseLayout
      titlePrimary="FIELD"
      titleAccent="MATE"
      summary="A full-stack sales force management platform built with 4 role-based portals (Salesperson, SOP Desk, Manager, Admin) on Node.js and Express 5, secured with device-bound JWT authentication and role-scoped REST APIs."
      techStack={['React 18', 'Vite', 'Tailwind CSS v4', 'Radix UI', 'Express 5', 'MySQL / MariaDB', 'JWT']}
      highlights={[
        {
          label: '4 role-based portals',
          text: 'Built dedicated workflows for Salesperson, SOP Desk, Manager, and Admin on Node.js with role-scoped REST APIs.',
        },
        {
          label: 'Device-bound security',
          text: 'Implemented device-bound JWT authentication to secure field sessions and portal actions.',
        },
        {
          label: 'Field attendance & visits',
          text: 'Implemented Start/End Day attendance tracking alongside GPS-stamped customer visit logging.',
        },
        {
          label: 'Order & expense automation',
          text: 'Built brand-sequenced order automation, field expense claims, and a real-time order desk with status/date filters and audit notes.',
        },
        {
          label: 'Target analytics',
          text: 'Added monthly target tracking and performance analytics with drill-down activity logs.',
        },
      ]}
      videoSrc="/images/projects/field-vid.mp4"
      liveCardDesc="Click here for a live preview to explore the field sales portals, order desk, and analytics."
    />
  );
}
