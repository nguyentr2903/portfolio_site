export type ProjectCategory = 'ML' | 'Creative Tech' | 'GenAI' | 'Audio' | 'Vision';

export interface Project {
  id: string;
  slug: string;
  title: string;
  hook: string;
  description: string;
  category: ProjectCategory[];
  tags: string[];
  metric?: {
    label: string;
    value: string;
  };
  githubUrl?: string;
  liveUrl?: string;
  problem: string;
  approach: string;
  results: string;
  learnings: string;
  systemDiagram?: string;
}

export const projects: Project[] = [
  {
    id: '1',
    slug: 'moodmirror',
    title: 'MoodMirror',
    hook: 'Transform audio sentiment into dynamic visual palettes and animations',
    description: 'A real-time emotion-to-visual system that analyzes audio sentiment and generates corresponding color palettes and fluid animations, creating an immersive audio-visual experience.',
    category: ['Audio', 'Creative Tech', 'ML'],
    tags: ['Audio Analysis', 'Sentiment Detection', 'Real-time Rendering', 'WebGL', 'Machine Learning'],
    metric: {
      label: 'Accuracy',
      value: '87%'
    },
    githubUrl: 'https://github.com/example/moodmirror',
    liveUrl: 'https://moodmirror.example.com',
    problem: 'Traditional audio visualization lacks emotional depth and personalization. Users wanted a more intuitive connection between their audio content and visual representation that reflects genuine emotional states.',
    approach: 'Developed a multi-stage pipeline: audio feature extraction using MFCC and spectral analysis, sentiment classification via fine-tuned transformer models, and a generative color palette system that maps emotions to harmonious color schemes. The animation engine uses WebGL for smooth, responsive visualizations.',
    results: 'Achieved 87% sentiment classification accuracy and reduced latency to <50ms. Users reported 3x higher engagement compared to traditional visualizers. The system successfully processes audio in real-time across multiple genres.',
    learnings: 'Real-time audio processing requires careful optimization between accuracy and performance. Color theory and emotional mapping need extensive user testing to feel natural. WebGL shaders can dramatically improve visual quality while maintaining 60fps.'
  },
  {
    id: '2',
    slug: 'styleshift-ai',
    title: 'StyleShift AI',
    hook: 'Outfit photo analysis with personalized style recommendations',
    description: 'An AI-powered fashion assistant that analyzes outfit photos and provides personalized style recommendations based on current trends, body type, and personal preferences.',
    category: ['Vision', 'GenAI', 'ML'],
    tags: ['Computer Vision', 'Fashion AI', 'Style Transfer', 'Recommendation Systems'],
    metric: {
      label: 'NMI',
      value: '0.74'
    },
    githubUrl: 'https://github.com/example/styleshift',
    liveUrl: 'https://styleshift.example.com',
    problem: 'Fashion advice is often generic and doesn\'t account for individual body types, existing wardrobe, or personal style preferences. Users needed a more personalized, data-driven approach to style recommendations.',
    approach: 'Built a comprehensive computer vision pipeline using fine-tuned ResNet and Vision Transformers for clothing detection and classification. Implemented a collaborative filtering system combined with style embeddings to generate personalized recommendations. Added style transfer capabilities for virtual try-ons.',
    results: 'Achieved NMI of 0.74 in style clustering, indicating strong semantic grouping. 78% of users rated recommendations as "highly relevant". The system processes outfit photos in under 2 seconds and scales to thousands of items.',
    learnings: 'Fashion is highly subjective, so combining multiple signals (trends, personal history, body type) is crucial. Style embeddings need extensive training data across diverse demographics. User feedback loops significantly improve recommendation quality over time.'
  },
  {
    id: '3',
    slug: 'dreamweaver',
    title: 'DreamWeaver',
    hook: 'Transform dream narratives into surreal imagery with psychological interpretation',
    description: 'A generative AI system that converts dream journal entries into surreal, dreamlike imagery and provides psychological insights based on dream symbolism and patterns.',
    category: ['GenAI', 'Creative Tech', 'ML'],
    tags: ['Text-to-Image', 'Dream Analysis', 'NLP', 'Stable Diffusion', 'Psychology'],
    metric: {
      label: 'User Satisfaction',
      value: '4.6/5'
    },
    githubUrl: 'https://github.com/example/dreamweaver',
    liveUrl: 'https://dreamweaver.example.com',
    problem: 'Dreams are ephemeral and difficult to visualize. People wanted a tool that could capture the surreal, symbolic nature of their dreams and provide meaningful psychological context, not just generic interpretations.',
    approach: 'Created a dual-model system: a fine-tuned Stable Diffusion model trained on surreal and dreamlike imagery, paired with a specialized prompt engineering system that translates natural language dream descriptions into evocative prompts. Integrated a dream analysis module using psychology datasets and symbolic interpretation frameworks.',
    results: 'Achieved 4.6/5 average user satisfaction rating. Generated images were rated 82% "capturing the dream essence" by users. The interpretation system successfully identified recurring themes in 89% of multi-entry analyses.',
    learnings: 'Dream visualization requires balancing realism with surrealism—too abstract and users disconnect, too realistic and it loses the dream quality. Prompt engineering is critical for maintaining emotional tone. Psychological interpretations must be nuanced and avoid overly clinical language.'
  },
  {
    id: '4',
    slug: 'personaforge',
    title: 'PersonaForge',
    hook: 'Generate cohesive personas with aesthetic visual outputs and backstories',
    description: 'An AI persona generator that creates detailed character profiles with consistent visual aesthetics, personality traits, and rich backstories for creative projects, games, and storytelling.',
    category: ['GenAI', 'Creative Tech', 'ML'],
    tags: ['Character Generation', 'LLM', 'Image Generation', 'Narrative AI', 'Aesthetics'],
    metric: {
      label: 'Consistency Score',
      value: '0.91'
    },
    githubUrl: 'https://github.com/example/personaforge',
    liveUrl: 'https://personaforge.example.com',
    problem: 'Creating consistent, detailed personas for creative projects is time-consuming and requires balancing visual aesthetics with narrative coherence. Designers and writers needed a tool that generates both visual and textual elements in harmony.',
    approach: 'Developed a multi-modal generation system combining GPT-4 for narrative generation with fine-tuned diffusion models for character visuals. Implemented a style consistency engine that maintains visual coherence across multiple character angles and expressions. Created a hierarchical generation process: personality → backstory → visual description → rendered character.',
    results: 'Achieved 0.91 consistency score across multiple character variations. Users generated an average of 12 personas per session, indicating high engagement. Generated personas were used in 67% of projects without major modifications.',
    learnings: 'Consistency across modalities is challenging—text descriptions must align perfectly with generated visuals. Style parameters need fine-tuning per aesthetic genre. The iterative generation approach (personality → story → visual) produces more coherent results than generating everything in parallel.'
  }
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}

export function getProjectsByCategory(category: ProjectCategory | 'All'): Project[] {
  if (category === 'All') return projects;
  return projects.filter(p => p.category.includes(category));
}
