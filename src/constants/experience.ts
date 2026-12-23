export type WorkExperience = {
  company: string
  logoUrl?: string
  href: string
  badges: string[]
  location: string
  title: string
  period: string
  description: string
  skills: string[]
}

export const workExperience: WorkExperience[] = [
  {
    company: 'Global Tech Solutions',
    href: 'https://gtsolutionsusa.com',
    badges: ['RAG', 'Automation'],
    location: 'Remote',
    title: 'AI Engineer',
    logoUrl: '/images/gtsolutions.webp',
    period: 'May 2024 - Present',
    description:
      'Built the RAG pipeline behind Postloom, a content workspace that embeds client posts in Pinecone and retrieves client-scoped context for LLM drafts. Automated the daily sync of a 120,000-product supplier feed to 2 Shopify stores, updating 16,600+ listings per run. Delivered an offline-first survey app for a WHO-funded nutrition study at Aga Khan Hospital, and shipped web and mobile CRM apps with role-based access for US daycare operators managing 1,000+ staff.',
    skills: ['LangChain', 'Pinecone', 'OpenAI', 'Python', 'Next.js', 'React Native', 'Docker', 'AWS'],
  },
  {
    company: 'Fiverr and Independent',
    href: '/projects#client-projects',
    badges: ['LLM Agents', 'Web Development'],
    location: 'Remote',
    title: 'Freelance Web Developer',
    period: 'Oct 2023 - Aug 2024, Sep 2025 - Present',
    description:
      'Developed Ask MYDV, an LLM agent that streams cited answers from live dealership records through read-only tools. Served BiRefNet segmentation on RunPod serverless GPUs for ReFrame, which processes up to 50 vehicle photos per session. Co-developed MyDealershipView, a multi-tenant dealer management system, connected 6 UK dealer sites to live inventory, and completed 14+ Fiverr projects, including Stripe storefronts.',
    skills: ['Next.js', 'TypeScript', 'PostgreSQL', 'Python', 'FastAPI', 'Docker'],
  },
  {
    company: 'Xeverse.io',
    href: 'https://xeverse.io',
    badges: ['AI Data', 'Frontend'],
    location: 'Remote',
    title: 'Junior Full-Stack Developer',
    logoUrl: '/images/xeverse.jpeg',
    period: 'Jun 2023 - Nov 2023',
    description:
      'Designed a Next.js CRM for 10,000+ records and the frontend of DataPlus, an AI training-data platform.',
    skills: ['Next.js', 'React', 'JavaScript', 'HTML', 'CSS'],
  },
]
