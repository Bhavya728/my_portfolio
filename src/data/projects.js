/**
 * PROJECT DATA
 * ------------
 * Swap these out for your own. Each project renders as a holographic HUD card in
 * the 3D "Jarvis panel" scroll sequence (and in the reduced-motion / mobile grid).
 *
 * Fields:
 *   id        unique string
 *   index     display number (P-01 ...)
 *   title     card headline
 *   subtitle  short kicker under the title
 *   year      shown on the HUD frame
 *   status    small badge text ("DEPLOYED", "LIVE", "ARCHIVE"...)
 *   summary   one-line pitch
 *   details   array of bullet strings
 *   tech      array of tech-stack labels (shown as chips)
 *   metrics   array of { label, value } stat read-outs
 *   accent    'cyan' | 'blue' | 'gold' — tints the card frame / glow
 *   image     path to preview image (in /public). Swap for a real screenshot.
 *   links     { live?, github? }
 */
export const projects = [
  {
    id: 'fricerce',
    index: 1,
    title: 'Fricerce',
    subtitle: 'AI Shopping Copilot',
    year: '2026',
    status: 'LIVE',
    accent: 'gold',
    summary:
      'An AI shopping assistant on Groq LLM that turns one sentence into a ready-to-checkout cart.',
    details: [
      'Interprets loosely-worded user intent, cutting average session duration by ~25%.',
      'Dual-path retrieval engine pairing O(1) DynamoDB lookups with Pinecone vector search.',
      'Serverless FastAPI backend streaming real-time results to a Next.js frontend via SSE.',
    ],
    tech: ['FastAPI', 'Next.js', 'AWS Lambda', 'DynamoDB', 'Pinecone', 'Groq', 'SSE'],
    metrics: [
      { label: 'Session ↓', value: '25%' },
      { label: 'Retrieval', value: 'O(1)+RAG' },
      { label: 'Stream', value: 'SSE' },
    ],
    image: '/previews/fricerce.svg',
    links: {
      live: 'https://fricerce.vercel.app/',
      github: 'https://github.com/Akshat191005/Fricerce',
    },
  },
  {
    id: 'rental',
    index: 2,
    title: 'Smart Rental Marketplace',
    subtitle: 'Full-Stack Rental Platform',
    year: '2025',
    status: 'DEPLOYED',
    accent: 'cyan',
    summary:
      'A full-stack rental marketplace with instant booking, secure auth, payments and real-time chat.',
    details: [
      'Instant booking flow with secure authentication and integrated payments.',
      'Host & admin dashboards plus real-time chat between hosts and renters.',
      'Built-in review & rating system to model trust into the marketplace.',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Payments API'],
    metrics: [
      { label: 'Auth', value: 'Secure' },
      { label: 'Chat', value: 'Realtime' },
      { label: 'Roles', value: 'Host/Admin' },
    ],
    image: '/previews/rental.svg',
    links: {
      github: 'https://github.com/Bhavya728/Smart-Rental-Marketplace',
    },
  },
  {
    id: 'chatsphere',
    index: 3,
    title: 'ChatSphere',
    subtitle: 'Real-Time Chat @ Scale',
    year: '2025',
    status: 'DEPLOYED',
    accent: 'blue',
    summary:
      'A scalable chat platform with WebRTC audio/video, holding 1,200+ concurrent users sub-300ms.',
    details: [
      '1,200+ concurrent users with sub-300ms message delivery.',
      'Reduced memory usage by 30% through optimized WebSocket connection pooling.',
      'Cut bandwidth usage by 35% with message compression tuned by profiling bottlenecks.',
    ],
    tech: ['WebSockets', 'WebRTC', 'Node.js', 'Redis'],
    metrics: [
      { label: 'Concurrent', value: '1200+' },
      { label: 'Latency', value: '<300ms' },
      { label: 'Bandwidth ↓', value: '35%' },
    ],
    image: '/previews/chat.svg',
    links: {
      github: 'https://github.com/Bhavya728/Real-time-chat-application',
    },
  },
  {
    id: 'legal-audit',
    index: 4,
    title: 'Legal Audit',
    subtitle: 'AI Contract Auditor',
    year: '2026',
    status: 'RESEARCH',
    accent: 'cyan',
    summary:
      'An AI contract auditor built on a RAG ingestion → audit pipeline for legal documents.',
    details: [
      'Ingests contracts and embeds clauses for retrieval-augmented analysis.',
      'Audit pipeline surfaces risky clauses and generates structured findings.',
      'Node.js service architecture around an embeddings + RAG core.',
    ],
    tech: ['Node.js', 'RAG', 'Embeddings', 'LLM'],
    metrics: [
      { label: 'Pipeline', value: 'RAG' },
      { label: 'Domain', value: 'Legal' },
      { label: 'Output', value: 'Structured' },
    ],
    image: '/previews/legal.svg',
    links: {
      github: 'https://github.com/Bhavya728/legal_audit',
    },
  },
  {
    id: 'wanderlust',
    index: 5,
    title: 'Wanderlust',
    subtitle: 'Travel Discovery Platform',
    year: '2025',
    status: 'ARCHIVE',
    accent: 'gold',
    summary:
      'A travel discovery platform with listings, reviews, ratings and a dark-mode UI.',
    details: [
      'Discover and list travel stays with rich detail pages.',
      'Community reviews & ratings to guide decisions.',
      'Server-rendered EJS views on an Express + MongoDB stack, with dark mode.',
    ],
    tech: ['EJS', 'Express', 'MongoDB', 'Node.js'],
    metrics: [
      { label: 'Stack', value: 'MEN+EJS' },
      { label: 'Reviews', value: 'Built-in' },
      { label: 'Theme', value: 'Dark' },
    ],
    image: '/previews/wanderlust.svg',
    links: {
      github: 'https://github.com/Bhavya728/Wanderlust-',
    },
  },
];

export const accentHex = {
  cyan: '#3be0ff',
  blue: '#2f6bff',
  gold: '#ffb63a',
};
