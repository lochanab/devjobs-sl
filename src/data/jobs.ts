import type { Job, JobType } from '../types'

function makeJob(
  n: number,
  title: string,
  company: string,
  location: string,
  type: JobType,
  stack: string[],
  salary: string,
  daysAgo: number,
  summary: string,
): Job {
  return {
    id: `job-${n}`,
    title,
    company,
    location,
    type,
    stack,
    salary,
    postedAt: new Date(Date.now() - daysAgo * 86_400_000).toISOString(),
    summary,
    description: `${company} is hiring a ${title} to join the team in ${location}. ${summary} You will own features end-to-end — implementation, testing, deploying, and monitoring in production — and work closely with product and design to ship weekly.`,
    requirements: [
      `Solid hands-on experience with ${stack.slice(0, 2).join(' and ')}`,
      'Comfortable with Git, code reviews, and agile teamwork',
      'Clear written and spoken English for async communication',
    ],
  }
}

export const jobs: Job[] = [
  makeJob(1, 'Senior Frontend Engineer', 'Orbit Labs', 'Hybrid – Colombo', 'Full-time', ['React', 'TypeScript', 'Next.js'], 'LKR 350k–500k / mo', 1, 'You will lead the rebuild of a logistics dashboard used by 40+ enterprise clients.'),
  makeJob(2, 'Full-Stack Engineer', 'Ceylon Cloud', 'Remote (Sri Lanka)', 'Full-time', ['Node.js', 'React', 'PostgreSQL'], 'LKR 300k–420k / mo', 2, 'Build and scale the billing and provisioning APIs behind a growing cloud platform.'),
  makeJob(3, 'Laravel Developer', 'Pearl eCommerce', 'Colombo 03', 'Full-time', ['PHP', 'Laravel', 'MySQL'], 'LKR 180k–260k / mo', 3, 'Extend an order-management system that processes thousands of deliveries a week.'),
  makeJob(4, 'Mobile Developer (Flutter)', 'Nova Digital', 'Colombo', 'Full-time', ['Flutter', 'TypeScript'], 'LKR 220k–320k / mo', 4, 'Ship consumer mobile apps for loyalty and payments on Android and iOS.'),
  makeJob(5, 'Backend Engineer (Java)', 'LankaPay', 'Colombo', 'Full-time', ['Java', 'Spring Boot', 'MySQL'], 'LKR 280k–400k / mo', 5, 'Work on payment switching services where reliability and auditability matter most.'),
  makeJob(6, 'Junior Web Developer', 'Galle Web Co', 'Galle', 'Full-time', ['WordPress', 'PHP'], 'LKR 70k–110k / mo', 5, 'Maintain and improve client websites for local hospitality and tourism brands.'),
  makeJob(7, 'Frontend Developer (React)', 'BlueLotus Systems', 'Remote (Sri Lanka)', 'Contract', ['React', 'TypeScript'], 'USD 1.2k–1.8k / mo', 6, 'Join a distributed team building a booking platform for regional travel operators.'),
  makeJob(8, 'DevOps Engineer', 'Ceylon Cloud', 'Colombo', 'Full-time', ['AWS', 'Docker', 'Node.js'], 'LKR 350k–500k / mo', 7, 'Own CI/CD pipelines, infrastructure-as-code, and observability for multi-tenant services.'),
  makeJob(9, 'React Native Developer', 'Zenith Apps', 'Kandy', 'Full-time', ['React Native', 'TypeScript'], 'LKR 200k–300k / mo', 8, 'Build cross-platform field-service apps used by utility crews across the island.'),
  makeJob(10, 'Python Data Engineer', 'Highland Data', 'Remote (Sri Lanka)', 'Full-time', ['Python', 'AWS', 'PostgreSQL'], 'LKR 300k–450k / mo', 9, 'Design ingestion pipelines and curated datasets that power client analytics.'),
  makeJob(11, 'QA Automation Engineer', 'SignalWorks', 'Colombo', 'Full-time', ['TypeScript', 'Node.js'], 'LKR 180k–250k / mo', 10, 'Write end-to-end test suites with Playwright and help teams ship with confidence.'),
  makeJob(12, 'Technical Lead', 'Serendib Soft', 'Hybrid – Colombo', 'Full-time', ['React', 'Node.js', 'PostgreSQL', 'AWS'], 'LKR 500k–700k / mo', 12, 'Lead a squad of five engineers building a multi-tenant HR platform.'),
  makeJob(13, 'Web Development Intern', 'Mora Ventures', 'Colombo', 'Internship', ['React', 'TypeScript'], 'LKR 40k–60k / mo', 13, 'Six-month internship on a product team with mentorship and real features shipped.'),
  makeJob(14, 'WordPress Developer (Part-time)', 'PalmTree Media', 'Remote (Sri Lanka)', 'Part-time', ['WordPress', 'PHP'], 'LKR 60k–90k / mo', 14, 'Maintain and optimize content sites for media clients, around 20 hours per week.'),
  makeJob(15, 'Full-Stack Engineer (Next.js)', 'AirLoom', 'Remote (Sri Lanka)', 'Full-time', ['Next.js', 'TypeScript', 'PostgreSQL'], 'LKR 280k–380k / mo', 15, 'Own features across a SaaS dashboard for small airlines and charter operators.'),
  makeJob(16, 'Backend Engineer (Node.js)', 'Harbour Analytics', 'Colombo', 'Full-time', ['Node.js', 'TypeScript', 'PostgreSQL'], 'LKR 250k–350k / mo', 16, 'Build high-volume event APIs processing shipping telemetry from 200+ vessels.'),
  makeJob(17, 'UI Engineer', 'Trailhead Labs', 'Hybrid – Colombo', 'Full-time', ['React', 'TypeScript'], 'LKR 240k–330k / mo', 18, 'Turn Figma designs into accessible, responsive components with high polish.'),
  makeJob(18, 'Mobile Developer (Flutter)', 'BrightPay', 'Colombo', 'Full-time', ['Flutter', 'Java'], 'LKR 230k–330k / mo', 19, 'Work on a wallet app with thousands of daily active users.'),
  makeJob(19, 'Platform Engineer', 'Cinnamon HR Tech', 'Remote (Sri Lanka)', 'Full-time', ['AWS', 'Docker', 'Node.js'], 'USD 2k–3k / mo', 20, 'Manage infrastructure and release tooling behind an HR SaaS used in 12 countries.'),
  makeJob(20, 'Python Developer (Django)', 'Island Logistics Tech', 'Negombo', 'Full-time', ['Python', 'Django', 'MySQL'], 'LKR 180k–280k / mo', 21, 'Build internal tools for fleet scheduling and customs documentation.'),
  makeJob(21, 'Frontend Developer (Vue)', 'Kingsbury Software', 'Jaffna', 'Full-time', ['Vue', 'TypeScript'], 'LKR 150k–220k / mo', 22, 'Maintain and extend an admin portal for a regional microfinance company.'),
  makeJob(22, 'Senior Full-Stack Engineer', 'Nebula Health', 'Remote (Sri Lanka)', 'Full-time', ['TypeScript', 'React', 'Node.js', 'PostgreSQL'], 'USD 2.5k–3.5k / mo', 24, 'Build patient-facing appointment and records software for clinics.'),
  makeJob(23, 'Junior Frontend Developer', 'Jaffna Dev Studio', 'Jaffna', 'Full-time', ['React', 'TypeScript'], 'LKR 80k–120k / mo', 26, 'Learn on the job building marketing sites and dashboards for SME clients.'),
  makeJob(24, 'Contract Frontend Developer', 'Lotus Cloud', 'Remote (Sri Lanka)', 'Contract', ['React', 'Next.js', 'TypeScript'], 'LKR 300k–400k / mo', 28, 'Six-month contract to build a customer portal for a cloud storage product.'),
  makeJob(25, 'Engineering Manager', 'Colombo FinTech Co', 'Colombo', 'Full-time', ['Node.js', 'AWS'], 'Negotiable', 31, 'Lead two cross-functional squads building lending and payments products.'),
]

export const STACK_OPTIONS = Array.from(new Set(jobs.flatMap((j) => j.stack))).sort()