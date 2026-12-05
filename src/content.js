// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file, nothing else,
//  to change what appears on the page.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Shruti Jayaraman',
  brand: 'Shruti Jayaraman’s Portfolio',
  status: 'may 2027 grad · us citizen',
  bio: 'I work on LLM evals and agents. Curious about what models get wrong, stubborn about fixing it.',
  email: 'shrujaya@umich.edu',
  location: 'Ann Arbor, MI',
  year: '2026',
  photo: '/avatar.png',
  photoWink: '/avatar-wink.png',
  // The real photo on the back of the flip card. Drop the file in public/
  // (portrait, roughly 4:5) and put its path here, e.g. '/shruti.jpg'.
  // While it's empty the back shows a 'coming soon' placeholder.
  photoReal: '/shruti.jpg',
  resumeUrl: '/shruti-jayaraman-resume.pdf',
  links: {
    github: 'https://github.com/shrujaya',
    linkedin: 'https://linkedin.com/in/shrutijayaraman',
    medium: 'https://medium.com/@sjayaraman2307',
  },
};

export const facts = [
  // badge: a Pixel sprite shown in the card's top-right corner, with an
  // optional handwritten badgeNote beside it.
  { label: 'currently', text: 'MS CSE student at the University of Michigan.', badge: 'blockM', badgeNote: 'go blue!!' },
  { label: 'interested in', text: 'Agents, NLP, good music, and iced coffee.' },
  { label: 'looking for', text: 'Full-time SWE and ML/AI roles. Open to relocation.' },
  { label: 'best way to reach me', text: profile.email, href: `mailto:${profile.email}` },
];

// Shown under the projects, as the toolkit behind them. Each tool appears
// once; the resume's "Domains" line is left out because the projects and
// experience above already say it.
export const skillGroups = [
  { name: 'Languages', items: ['python', 'c++', 'java', 'c', 'sql', 'typescript', 'javascript', 'bash'] },
  { name: 'ML & AI', items: ['pytorch', 'tensorflow', 'hugging face transformers', 'scikit-learn', 'langchain', 'langgraph', 'rag', 'llm evaluation', 'stable diffusion'] },
  { name: 'Data & infra', items: ['pandas', 'numpy', 'weights & biases', 'docker', 'git', 'github actions (ci/cd)', 'fastapi', 'streamlit', 'linux', 'slurm', 'aws', 'mysql', 'sqlite', 'chromadb'] },
];

// An item is either a plain string, or an array of parts where an object
// becomes a link: { text, href }.
export const now = {
  updated: 'last updated · september 2026',
  items: [
    'Spent the summer upskilling',
    'Taking Advanced Compilers and Reinforcement Learning this Fall',
    [
      'Starting an apprenticeship with ',
      { text: 'GigXR', href: 'https://www.gigxr.com/' },
      ' through the ',
      {
        text: 'Perot Jain TechLab',
        href: 'https://cfe.umich.edu/launch/perot-jain-techlab-series/perot-jain-techlab-healthtech/',
      },
    ],
  ],
};

// One tile per organization. `positions` holds the roles held there — the
// per-position dates only show when there is more than one. `impact` is one
// short line on what the work did; keep it to a single sentence.
export const roles = [
  {
    org: 'GigXR',
    note: 'Perot Jain TechLab',
    location: 'Ann Arbor, MI',
    dates: 'Sep 2026 — Now',
    positions: [
      {
        title: 'AI Engineer',
        impact: 'Building the LLM scorer that grades nursing students’ conversations with an AI patient. It scores 21 rubric items, and every score cites the transcript.',
        details: [
          'Each rubric item gets its own model call. One call for all 21 items hit token limits and returned incomplete results.',
          'Every score cites a line from the transcript. A check confirms the quote is really there before an instructor sees it.',
          'Built a perturbation harness that edits transcripts on purpose. Scores should move when the conversation changes, and stay put when it doesn’t.',
        ],
        tags: ['llm-as-judge', 'evals', 'clinical nlp', 'python'],
      },
    ],
  },
  {
    org: 'University of Michigan',
    location: 'Ann Arbor, MI',
    dates: 'Oct 2025 — Now',
    positions: [
      {
        title: 'Student Researcher',
        at: 'Blablablab',
        atHref: 'https://blablablab.si.umich.edu/',
        dates: 'Jun 2026 — Now',
        impact: 'Studying bias in 5,250 personas written by 5 LLM families. Each one is labeled against a bias codebook and checked by two LLM judges.',
        details: [
          'Wrote the Python pipeline that labels each persona on the Anthropic API. The codebook has 11 bias categories.',
          'Found a loophole that let subtle bias slip past both judges. The judges also graded their own model’s personas differently from other models’.',
        ],
        tags: ['llm bias', 'evals', 'annotation'],
      },
      {
        title: 'Student Researcher',
        at: 'LIT Lab',
        atHref: 'https://lit.eecs.umich.edu/',
        dates: 'Oct 2025 — Now',
        impact: 'Co-designed a RAG system that helps patients prep for doctor visits. It cut their mental effort 19%. Also co-authored a study of LLM patient simulators.',
        details: [
          'Built the RAG system’s evaluation with 20 real and 90 simulated patients. Mental effort fell from 4.80 to 3.90 vs. a plain LLM (p = 0.014). Under review at ACL.',
          'The simulator study follows full 8-session therapy courses. A standard LLM judge ranked one simulator second best, even though it fell short on all three of our tests.',
        ],
        tags: ['rag', 'patient simulation', 'clinical nlp'],
      },
    ],
  },
  {
    org: 'Caterpillar Inc.',
    location: 'Chennai, India',
    dates: 'Jan 2023 — May 2025',
    positions: [
      {
        title: 'Automation Engineer',
        impact: 'Validated GNSS/IMU sensor fusion for autonomous mining vehicles in simulation. Navigation latency dropped 15%. Automated checks cut manual validation 60%.',
        details: [
          'The vehicles work at high altitude and underground, where GPS is weak or missing. Validation covered those conditions.',
          'Added two physics engines (Bullet3 and ODE) to an in-house simulator to model underground terrain. This replaced physical test-site runs.',
          'The automated checks flag mismatches across 4 databases of 12,000+ records each.',
        ],
        tags: ['python', 'c++', 'simulation', 'systems engg'],
      },
    ],
  },
];

export const education = [
  {
    dates: 'Aug 2025 — May 2027',
    degree: 'M.S., Computer Science and Engineering',
    school: 'University of Michigan',
    location: 'Ann Arbor, MI',
    gpa: '3.7',
    gpaScale: '4.0',
    courses: [
      'nlp',
      'randomness & computation',
      'scalable agentic systems',
      'computer vision',
      'open source innovation',
      'compilers',
      'reinforcement learning',
    ],
  },
  {
    dates: 'Jul 2019 — Apr 2023',
    degree: 'B.E., Computer Science and Engineering',
    school: 'College of Engineering, Guindy',
    location: 'Chennai, India',
    gpa: '9.3',
    gpaScale: '10',
    courses: [],
  },
];

// `icon` names a pixel sprite in src/pixel.jsx (chat, branch, database,
// heartbreak, ...). `result` is the headline number, shown under the blurb.
// `demo` is an optional live link shown next to the GitHub icon.
// `award` is the text on the badge beside the year. It's drawn in mono caps,
// so write it in lowercase here and keep it short.
// `how` and `owned` sit behind the card's "how it works" toggle. `how` walks
// through what happens, step by step, in order (shown numbered). `owned` is
// what I built myself on a team project.
export const projects = [
  {
    num: '01',
    year: '2025',
    title: 'Git-Hired',
    icon: 'chat',
    blurb: 'An AI interview platform where a video avatar asks the questions. Four Claude agents run it end to end, from résumé screening to the hiring report. Code is graded against how the candidate explains it.',
    result: '4 agents · difficulty adapts ±2 levels mid-interview',
    how: [
      'A résumé-evaluator agent reads the résumé against the job description. It sets focus areas and a starting difficulty.',
      'A Tavus video avatar asks the questions. For every line, it calls our FastAPI backend through an OpenAI-compatible endpoint.',
      'Each answer is scored 0 to 100. The next question moves up or down by up to two levels.',
      'A code-evaluator agent grades the coding round. Then a report agent emails the hiring manager a PDF.',
    ],
    owned: 'I built the interviewer and code-evaluator agents. I also built the coding round and set up Docker.',
    tags: ['fastapi', 'react', 'typescript', 'websockets', 'multi-agent'],
    url: 'https://github.com/shrujaya/git-hired',
    award: 'entrepreneurship, cbc hackathon',
  },
  {
    num: '02',
    year: '2026',
    title: 'RepoRanger',
    icon: 'branch',
    blurb: 'A GitHub App that reviews PRs with Llama 3.3 70B and cleans up stale branches. It runs as an Action inside your own repo, so your code and API key never leave it.',
    result: '44 github stars · $0 infrastructure cost',
    how: [
      'When a PR opens, a dispatcher on Vercel’s free tier gets the webhook. It triggers a GitHub Actions worker inside your repo.',
      'The worker sends the diff to Llama 3.3 70B on Groq. It posts the review as PR comments.',
      'To clean up, you open an issue with a keyword like dead+branches=30. The worker lists the stale branches.',
      'A branch is deleted only when an admin replies with its name.',
    ],
    owned: 'I wrote the review prompts and comment format. I also upgraded the model and fixed reviews that were failing silently.',
    tags: ['github actions', 'llama 3.3', 'groq'],
    url: 'https://github.com/shrujaya/repo-ranger',
  },
  {
    num: '03',
    year: '2026',
    title: 'MemHub',
    icon: 'database',
    blurb: 'Shared memory for agent teams. SQLite holds working memory and ChromaDB holds long-term memory. Policies keep every agent inside its token budget.',
    result: '6% lower latency · 25% better memory-budget adherence',
    how: [
      'An AutoGen agent team stores and fetches memories through a FastAPI service.',
      'Search checks SQLite working memory first. If keyword hits aren’t enough, it falls back to semantic search in ChromaDB.',
      'When working memory goes over budget, a local Ollama model summarizes the oldest 70% into ChromaDB.',
      'Eviction runs as LRU, FIFO or LFU. Memories that keep getting retrieved are promoted back to SQLite.',
    ],
    owned: 'I built the first working version of the two-tier store in FastAPI. I also built the AutoGen agent team that tests it.',
    tags: ['sqlite', 'chromadb', 'agents'],
    url: 'https://github.com/shrujaya/memhub',
  },
  {
    num: '04',
    year: '2026',
    title: 'GudTrms',
    icon: 'heartbreak',
    blurb: 'An iMessage mediator for breakups. Each person gets their own isolated Claude agents. Fair-division math proposes the split, and only a yes or no crosses between sides.',
    result: '~$0.30 per case · built in 24 hours',
    how: [
      'You text START to gudtrms on iMessage. A Claude chat agent learns what you want, and your ex never sees it.',
      'Your ex gets an invite, and each of you gets an advocate agent. Advocates have hard limits they can’t override.',
      'A deterministic mediator proposes deals with Knaster’s fair-division procedure. Advocates can only accept or reject.',
      'A protocol gate blocks every other message. Once both sides accept, you each get the same written agreement.',
    ],
    owned: 'I built the mediator, the advocate agents and the protocol gate. I also built the judge view and per-case cost tracking.',
    tags: ['typescript', 'claude', 'multi-agent', 'postgres', 'docker'],
    url: 'https://github.com/shrujaya/gudtrms',
    demo: 'https://gudtrms.tech/demo',
    award: 'best .tech domain name, mhacks',
  },
];

// The research section, after experience and education. `self` is the author to set in bold.
// Work under review goes in with `status: 'under review'` and no `url`, so it
// counts without exposing an anonymous submission. While a paper is anonymous,
// list only `self` in `authors` and say so in `authorsNote`.
export const publications = [
  {
    year: '2026',
    title: 'Beyond Single Dialog: Evaluating LLM Patient Simulation under Multi-session Therapy Courses',
    authors: ['S. Jayaraman'],
    authorsNote: 'with co-authors, names withheld during review',
    self: 'S. Jayaraman',
    status: 'under review · ACL ARR',
  },
  {
    year: '2026',
    title: 'From Clinical Need to NLP System: Lessons from Building a Patient Advocate with Large Language Models',
    authors: ['S. Jayaraman'],
    authorsNote: 'with co-authors, names withheld during review',
    self: 'S. Jayaraman',
    status: 'under review · ACL ARR',
  },
  {
    year: '2026',
    title: 'PatientAdvocateLM: A Clinically Grounded Retrieval-Augmented Conversational Agent for Medical Visit Preparation',
    authors: ['S. Liu', 'S. Jayaraman', 'L. An', 'R. Mihalcea'],
    self: 'S. Jayaraman',
    venue: 'poster · MSLD 2026',
  },
  {
    year: '2024',
    title: 'TexAVi: Generating Stereoscopic VR Video Clips from Text Descriptions',
    authors: ['S. Jayaraman', 'R. Bhavya', 'V. Srihari', 'V. M. A. Rajam'],
    self: 'S. Jayaraman',
    venue: 'IEEE CVMI 2024',
    url: 'https://doi.org/10.1109/CVMI61877.2024.10782691',
  },
];

// The closing panel at the bottom of the page: one last nudge for someone
// who read all the way down, with email, LinkedIn and the résumé.
export const contact = {
  kicker: 'contact',
  title: 'Like what you see?',
  accent: 'Let’s chat.',
  text: 'Open to full-time SWE and ML/AI roles from May 2027. Email is the quickest way to reach me.',
};

// The writing panel, its nav item and the Medium button in the hero are
// hidden until there's something to read. Set this to true to bring all
// three back.
export const showWriting = false;

// Shown in the writing panel while there's nothing to link to yet.
// Once there are posts to show (on Medium or wherever), replace this with
// a `posts` array of { date, title, tags, read, url } and swap the empty
// state in App.jsx back for the list it replaced.
export const writingNote = 'New articles are brewing, check back soon.';

const allNav = [
  { id: 'home', label: 'about' },
  { id: 'now', label: 'now' },
  { id: 'experience', label: 'experience' },
  { id: 'research', label: 'research' },
  { id: 'projects', label: 'projects' },
  { id: 'blog', label: 'writing' },
];

export const nav = allNav.filter((item) => showWriting || item.id !== 'blog');
