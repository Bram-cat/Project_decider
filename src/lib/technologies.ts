export interface Technology {
  id: string;
  name: string;
  category: TechCategory;
  icon?: string;
}

export type TechCategory =
  | "frontend"
  | "backend"
  | "database"
  | "mobile"
  | "devops"
  | "ai-ml"
  | "other";

export const TECHNOLOGIES: Technology[] = [
  // Frontend
  { id: "react", name: "React", category: "frontend" },
  { id: "nextjs", name: "Next.js", category: "frontend" },
  { id: "vue", name: "Vue.js", category: "frontend" },
  { id: "angular", name: "Angular", category: "frontend" },
  { id: "svelte", name: "Svelte", category: "frontend" },
  { id: "typescript", name: "TypeScript", category: "frontend" },
  { id: "javascript", name: "JavaScript", category: "frontend" },
  { id: "tailwindcss", name: "Tailwind CSS", category: "frontend" },
  { id: "html-css", name: "HTML/CSS", category: "frontend" },

  // Backend
  { id: "nodejs", name: "Node.js", category: "backend" },
  { id: "python", name: "Python", category: "backend" },
  { id: "golang", name: "Go", category: "backend" },
  { id: "rust", name: "Rust", category: "backend" },
  { id: "java", name: "Java", category: "backend" },
  { id: "csharp", name: "C#", category: "backend" },
  { id: "php", name: "PHP", category: "backend" },
  { id: "ruby", name: "Ruby", category: "backend" },
  { id: "django", name: "Django", category: "backend" },
  { id: "fastapi", name: "FastAPI", category: "backend" },
  { id: "express", name: "Express.js", category: "backend" },

  // Database
  { id: "postgresql", name: "PostgreSQL", category: "database" },
  { id: "mysql", name: "MySQL", category: "database" },
  { id: "mongodb", name: "MongoDB", category: "database" },
  { id: "redis", name: "Redis", category: "database" },
  { id: "sqlite", name: "SQLite", category: "database" },
  { id: "supabase", name: "Supabase", category: "database" },
  { id: "firebase", name: "Firebase", category: "database" },
  { id: "prisma", name: "Prisma", category: "database" },

  // Mobile
  { id: "react-native", name: "React Native", category: "mobile" },
  { id: "flutter", name: "Flutter", category: "mobile" },
  { id: "swift", name: "Swift", category: "mobile" },
  { id: "kotlin", name: "Kotlin", category: "mobile" },
  { id: "expo", name: "Expo", category: "mobile" },

  // DevOps
  { id: "docker", name: "Docker", category: "devops" },
  { id: "kubernetes", name: "Kubernetes", category: "devops" },
  { id: "aws", name: "AWS", category: "devops" },
  { id: "gcp", name: "Google Cloud", category: "devops" },
  { id: "azure", name: "Azure", category: "devops" },
  { id: "vercel", name: "Vercel", category: "devops" },
  { id: "github-actions", name: "GitHub Actions", category: "devops" },

  // AI/ML
  { id: "tensorflow", name: "TensorFlow", category: "ai-ml" },
  { id: "pytorch", name: "PyTorch", category: "ai-ml" },
  { id: "openai", name: "OpenAI API", category: "ai-ml" },
  { id: "langchain", name: "LangChain", category: "ai-ml" },
  { id: "huggingface", name: "Hugging Face", category: "ai-ml" },

  // Other
  { id: "graphql", name: "GraphQL", category: "other" },
  { id: "rest-api", name: "REST APIs", category: "other" },
  { id: "websockets", name: "WebSockets", category: "other" },
  { id: "stripe", name: "Stripe", category: "other" },
  { id: "auth0", name: "Auth0", category: "other" },
  { id: "clerk", name: "Clerk", category: "other" },
];

export const CATEGORY_LABELS: Record<TechCategory, string> = {
  frontend: "Frontend",
  backend: "Backend",
  database: "Database",
  mobile: "Mobile",
  devops: "DevOps & Cloud",
  "ai-ml": "AI & Machine Learning",
  other: "Other Tools",
};

export function getTechnologiesByCategory(): Record<TechCategory, Technology[]> {
  const grouped: Record<TechCategory, Technology[]> = {
    frontend: [],
    backend: [],
    database: [],
    mobile: [],
    devops: [],
    "ai-ml": [],
    other: [],
  };

  TECHNOLOGIES.forEach((tech) => {
    grouped[tech.category].push(tech);
  });

  return grouped;
}
