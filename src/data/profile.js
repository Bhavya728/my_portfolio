/**
 * PROFILE / SITE DATA
 * Swap these for your own identity + skill read-outs.
 */
export const profile = {
  name: 'Bhavya Kalal',
  handle: 'BHAVYA-728',
  title: 'Full-Stack & AI Developer',
  role: 'Multi-Agent LLM Systems · Serverless Backends · Real-Time Systems',
  location: 'Thapar Institute of Engineering & Technology',
  email: 'kalalbk27@gmail.com',
  phone: '+91 70238 26906',
  summary:
    'Computer Engineering student who builds systems end-to-end — from AI-driven copilots to real-time platforms — with a focus on scalable architecture and reliable delivery. I take ambiguous problems, reason them down to fundamentals, and ship working products.',
  links: {
    github: 'https://github.com/Bhavya728',
    linkedin: 'https://www.linkedin.com/in/bhavya-k-a7714626a/',
    email: 'mailto:kalalbk27@gmail.com',
  },
};

/**
 * "Core systems" for the About panel — qualitative, evidence-backed readouts
 * instead of made-up skill percentages. `desc` is the proof, `status` is the
 * HUD badge shown next to it.
 */
export const systems = [
  {
    label: 'Full-Stack Development',
    desc: 'React · Next.js · Node · FastAPI — 6+ shipped builds',
    status: 'ONLINE',
    accent: 'cyan',
  },
  {
    label: 'Generative AI & Agents',
    desc: 'LangChain · LangGraph · RAG · multi-agent workflows',
    status: 'ACTIVE',
    accent: 'gold',
  },
  {
    label: 'Real-Time Systems',
    desc: 'WebSockets · WebRTC — 1,200+ concurrent, <300ms',
    status: 'ONLINE',
    accent: 'blue',
  },
  {
    label: 'Problem Solving / DSA',
    desc: '450+ problems · 1750+ peak contest rating',
    status: 'TRAINING',
    accent: 'cyan',
  },
];

// Quick "system status" read-outs for the About panel.
export const highlights = [
  { label: 'CGPA', value: '8.44 / 10' },
  { label: 'LeetCode Peak', value: '1750+' },
  { label: 'DSA Solved', value: '450+' },
  { label: 'HackOn w/ Amazon', value: 'Top 300 / 21k' },
];

/**
 * Tech constellation nodes. `group` tints/positions them; `size` sets the node
 * radius. These render as glowing nodes in the 3D constellation and as chips.
 */
export const skills = [
  { label: 'Python', group: 'lang', size: 1.25 },
  { label: 'JavaScript', group: 'lang', size: 1.2 },
  { label: 'C / C++', group: 'lang', size: 1.0 },
  { label: 'SQL', group: 'lang', size: 0.9 },

  { label: 'React', group: 'web', size: 1.25 },
  { label: 'Next.js', group: 'web', size: 1.2 },
  { label: 'Node.js', group: 'web', size: 1.15 },
  { label: 'Express', group: 'web', size: 1.0 },
  { label: 'FastAPI', group: 'web', size: 1.1 },
  { label: 'Tailwind', group: 'web', size: 0.95 },

  { label: 'LangChain', group: 'ai', size: 1.1 },
  { label: 'LangGraph', group: 'ai', size: 1.2 },
  { label: 'RAG', group: 'ai', size: 1.05 },
  { label: 'Pinecone', group: 'ai', size: 1.0 },
  { label: 'LangSmith', group: 'ai', size: 0.9 },

  { label: 'MongoDB', group: 'data', size: 1.1 },
  { label: 'DynamoDB', group: 'data', size: 1.05 },
  { label: 'Redis', group: 'data', size: 1.0 },
  { label: 'AWS', group: 'data', size: 1.1 },
  { label: 'Three.js', group: 'web', size: 1.0 },
  { label: 'Git', group: 'data', size: 0.95 },
];

export const skillGroupColor = {
  lang: '#3be0ff',
  web: '#5b8dff',
  ai: '#ffb63a',
  data: '#8af5ff',
};
