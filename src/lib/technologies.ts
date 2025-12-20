export interface Technology {
  id: string;
  name: string;
  category: TechCategory;
  icon?: string;
}

export type TechCategory =
  | "languages"
  | "frontend-frameworks"
  | "frontend-styling"
  | "backend-frameworks"
  | "backend-runtime"
  | "database"
  | "database-tools"
  | "mobile-native"
  | "mobile-cross-platform"
  | "cloud-hosting"
  | "devops"
  | "ai-ml"
  | "authentication"
  | "payments"
  | "apis-services";

export const TECHNOLOGIES: Technology[] = [
  // Programming Languages
  { id: "javascript", name: "JavaScript", category: "languages" },
  { id: "typescript", name: "TypeScript", category: "languages" },
  { id: "python", name: "Python", category: "languages" },
  { id: "java", name: "Java", category: "languages" },
  { id: "csharp", name: "C#", category: "languages" },
  { id: "cpp", name: "C++", category: "languages" },
  { id: "c", name: "C", category: "languages" },
  { id: "golang", name: "Go", category: "languages" },
  { id: "rust", name: "Rust", category: "languages" },
  { id: "php", name: "PHP", category: "languages" },
  { id: "ruby", name: "Ruby", category: "languages" },
  { id: "scala", name: "Scala", category: "languages" },
  { id: "kotlin", name: "Kotlin", category: "languages" },
  { id: "swift", name: "Swift", category: "languages" },
  { id: "dart", name: "Dart", category: "languages" },
  { id: "elixir", name: "Elixir", category: "languages" },
  { id: "clojure", name: "Clojure", category: "languages" },
  { id: "haskell", name: "Haskell", category: "languages" },
  { id: "lua", name: "Lua", category: "languages" },
  { id: "r", name: "R", category: "languages" },

  // Frontend Frameworks
  { id: "react", name: "React", category: "frontend-frameworks" },
  { id: "nextjs", name: "Next.js", category: "frontend-frameworks" },
  { id: "vue", name: "Vue.js", category: "frontend-frameworks" },
  { id: "nuxt", name: "Nuxt.js", category: "frontend-frameworks" },
  { id: "angular", name: "Angular", category: "frontend-frameworks" },
  { id: "svelte", name: "Svelte", category: "frontend-frameworks" },
  { id: "sveltekit", name: "SvelteKit", category: "frontend-frameworks" },
  { id: "solid", name: "Solid.js", category: "frontend-frameworks" },
  { id: "qwik", name: "Qwik", category: "frontend-frameworks" },
  { id: "astro", name: "Astro", category: "frontend-frameworks" },
  { id: "remix", name: "Remix", category: "frontend-frameworks" },
  { id: "gatsby", name: "Gatsby", category: "frontend-frameworks" },
  { id: "htmx", name: "HTMX", category: "frontend-frameworks" },
  { id: "alpine", name: "Alpine.js", category: "frontend-frameworks" },

  // Frontend Styling & UI
  { id: "html-css", name: "HTML/CSS", category: "frontend-styling" },
  { id: "tailwindcss", name: "Tailwind CSS", category: "frontend-styling" },
  { id: "sass", name: "Sass/SCSS", category: "frontend-styling" },
  { id: "bootstrap", name: "Bootstrap", category: "frontend-styling" },
  { id: "material-ui", name: "Material UI", category: "frontend-styling" },
  { id: "chakra-ui", name: "Chakra UI", category: "frontend-styling" },
  { id: "ant-design", name: "Ant Design", category: "frontend-styling" },
  { id: "shadcn", name: "shadcn/ui", category: "frontend-styling" },
  { id: "radix", name: "Radix UI", category: "frontend-styling" },
  { id: "styled-components", name: "Styled Components", category: "frontend-styling" },
  { id: "emotion", name: "Emotion", category: "frontend-styling" },
  { id: "framer-motion", name: "Framer Motion", category: "frontend-styling" },

  // Backend Frameworks
  { id: "express", name: "Express.js", category: "backend-frameworks" },
  { id: "fastify", name: "Fastify", category: "backend-frameworks" },
  { id: "nestjs", name: "NestJS", category: "backend-frameworks" },
  { id: "hono", name: "Hono", category: "backend-frameworks" },
  { id: "django", name: "Django", category: "backend-frameworks" },
  { id: "flask", name: "Flask", category: "backend-frameworks" },
  { id: "fastapi", name: "FastAPI", category: "backend-frameworks" },
  { id: "rails", name: "Ruby on Rails", category: "backend-frameworks" },
  { id: "laravel", name: "Laravel", category: "backend-frameworks" },
  { id: "spring", name: "Spring Boot", category: "backend-frameworks" },
  { id: "dotnet", name: ".NET Core", category: "backend-frameworks" },
  { id: "phoenix", name: "Phoenix", category: "backend-frameworks" },
  { id: "gin", name: "Gin (Go)", category: "backend-frameworks" },
  { id: "fiber", name: "Fiber (Go)", category: "backend-frameworks" },
  { id: "actix", name: "Actix (Rust)", category: "backend-frameworks" },
  { id: "axum", name: "Axum (Rust)", category: "backend-frameworks" },

  // Backend Runtime & Tools
  { id: "nodejs", name: "Node.js", category: "backend-runtime" },
  { id: "deno", name: "Deno", category: "backend-runtime" },
  { id: "bun", name: "Bun", category: "backend-runtime" },
  { id: "graphql", name: "GraphQL", category: "backend-runtime" },
  { id: "rest-api", name: "REST APIs", category: "backend-runtime" },
  { id: "trpc", name: "tRPC", category: "backend-runtime" },
  { id: "websockets", name: "WebSockets", category: "backend-runtime" },
  { id: "grpc", name: "gRPC", category: "backend-runtime" },

  // Databases
  { id: "postgresql", name: "PostgreSQL", category: "database" },
  { id: "mysql", name: "MySQL", category: "database" },
  { id: "mariadb", name: "MariaDB", category: "database" },
  { id: "mongodb", name: "MongoDB", category: "database" },
  { id: "redis", name: "Redis", category: "database" },
  { id: "sqlite", name: "SQLite", category: "database" },
  { id: "cassandra", name: "Cassandra", category: "database" },
  { id: "dynamodb", name: "DynamoDB", category: "database" },
  { id: "elasticsearch", name: "Elasticsearch", category: "database" },
  { id: "neo4j", name: "Neo4j", category: "database" },
  { id: "cockroachdb", name: "CockroachDB", category: "database" },
  { id: "planetscale", name: "PlanetScale", category: "database" },
  { id: "neon", name: "Neon", category: "database" },

  // Database Tools & ORMs
  { id: "prisma", name: "Prisma", category: "database-tools" },
  { id: "drizzle", name: "Drizzle ORM", category: "database-tools" },
  { id: "typeorm", name: "TypeORM", category: "database-tools" },
  { id: "sequelize", name: "Sequelize", category: "database-tools" },
  { id: "mongoose", name: "Mongoose", category: "database-tools" },
  { id: "sqlalchemy", name: "SQLAlchemy", category: "database-tools" },
  { id: "supabase", name: "Supabase", category: "database-tools" },
  { id: "firebase", name: "Firebase", category: "database-tools" },
  { id: "convex", name: "Convex", category: "database-tools" },
  { id: "appwrite", name: "Appwrite", category: "database-tools" },
  { id: "pocketbase", name: "PocketBase", category: "database-tools" },

  // Mobile - Native Development
  { id: "swift-ios", name: "Swift (iOS)", category: "mobile-native" },
  { id: "swiftui", name: "SwiftUI", category: "mobile-native" },
  { id: "uikit", name: "UIKit", category: "mobile-native" },
  { id: "kotlin-android", name: "Kotlin (Android)", category: "mobile-native" },
  { id: "jetpack-compose", name: "Jetpack Compose", category: "mobile-native" },
  { id: "java-android", name: "Java (Android)", category: "mobile-native" },

  // Mobile - Cross-Platform
  { id: "react-native", name: "React Native", category: "mobile-cross-platform" },
  { id: "expo", name: "Expo", category: "mobile-cross-platform" },
  { id: "flutter", name: "Flutter", category: "mobile-cross-platform" },
  { id: "ionic", name: "Ionic", category: "mobile-cross-platform" },
  { id: "capacitor", name: "Capacitor", category: "mobile-cross-platform" },
  { id: "tauri", name: "Tauri", category: "mobile-cross-platform" },
  { id: "electron", name: "Electron", category: "mobile-cross-platform" },
  { id: "nativescript", name: "NativeScript", category: "mobile-cross-platform" },

  // Cloud & Hosting
  { id: "vercel", name: "Vercel", category: "cloud-hosting" },
  { id: "netlify", name: "Netlify", category: "cloud-hosting" },
  { id: "railway", name: "Railway", category: "cloud-hosting" },
  { id: "render", name: "Render", category: "cloud-hosting" },
  { id: "fly-io", name: "Fly.io", category: "cloud-hosting" },
  { id: "heroku", name: "Heroku", category: "cloud-hosting" },
  { id: "aws", name: "AWS", category: "cloud-hosting" },
  { id: "gcp", name: "Google Cloud", category: "cloud-hosting" },
  { id: "azure", name: "Azure", category: "cloud-hosting" },
  { id: "digitalocean", name: "DigitalOcean", category: "cloud-hosting" },
  { id: "cloudflare", name: "Cloudflare", category: "cloud-hosting" },
  { id: "linode", name: "Linode", category: "cloud-hosting" },

  // DevOps & CI/CD
  { id: "docker", name: "Docker", category: "devops" },
  { id: "kubernetes", name: "Kubernetes", category: "devops" },
  { id: "terraform", name: "Terraform", category: "devops" },
  { id: "github-actions", name: "GitHub Actions", category: "devops" },
  { id: "gitlab-ci", name: "GitLab CI", category: "devops" },
  { id: "jenkins", name: "Jenkins", category: "devops" },
  { id: "circleci", name: "CircleCI", category: "devops" },
  { id: "nginx", name: "Nginx", category: "devops" },
  { id: "ansible", name: "Ansible", category: "devops" },
  { id: "pulumi", name: "Pulumi", category: "devops" },

  // AI & Machine Learning
  { id: "openai", name: "OpenAI API", category: "ai-ml" },
  { id: "anthropic", name: "Claude API", category: "ai-ml" },
  { id: "gemini", name: "Google Gemini", category: "ai-ml" },
  { id: "langchain", name: "LangChain", category: "ai-ml" },
  { id: "llamaindex", name: "LlamaIndex", category: "ai-ml" },
  { id: "huggingface", name: "Hugging Face", category: "ai-ml" },
  { id: "tensorflow", name: "TensorFlow", category: "ai-ml" },
  { id: "pytorch", name: "PyTorch", category: "ai-ml" },
  { id: "scikit-learn", name: "scikit-learn", category: "ai-ml" },
  { id: "keras", name: "Keras", category: "ai-ml" },
  { id: "pandas", name: "Pandas", category: "ai-ml" },
  { id: "numpy", name: "NumPy", category: "ai-ml" },
  { id: "vercel-ai", name: "Vercel AI SDK", category: "ai-ml" },
  { id: "replicate", name: "Replicate", category: "ai-ml" },

  // Authentication
  { id: "clerk", name: "Clerk", category: "authentication" },
  { id: "auth0", name: "Auth0", category: "authentication" },
  { id: "nextauth", name: "NextAuth.js", category: "authentication" },
  { id: "firebase-auth", name: "Firebase Auth", category: "authentication" },
  { id: "supabase-auth", name: "Supabase Auth", category: "authentication" },
  { id: "passport", name: "Passport.js", category: "authentication" },
  { id: "lucia", name: "Lucia Auth", category: "authentication" },
  { id: "kinde", name: "Kinde", category: "authentication" },
  { id: "keycloak", name: "Keycloak", category: "authentication" },
  { id: "okta", name: "Okta", category: "authentication" },

  // Payments & Billing
  { id: "stripe", name: "Stripe", category: "payments" },
  { id: "paypal", name: "PayPal", category: "payments" },
  { id: "lemonsqueezy", name: "Lemon Squeezy", category: "payments" },
  { id: "paddle", name: "Paddle", category: "payments" },
  { id: "razorpay", name: "Razorpay", category: "payments" },
  { id: "braintree", name: "Braintree", category: "payments" },

  // APIs & Services
  { id: "twilio", name: "Twilio", category: "apis-services" },
  { id: "sendgrid", name: "SendGrid", category: "apis-services" },
  { id: "resend", name: "Resend", category: "apis-services" },
  { id: "mailgun", name: "Mailgun", category: "apis-services" },
  { id: "aws-s3", name: "AWS S3", category: "apis-services" },
  { id: "cloudinary", name: "Cloudinary", category: "apis-services" },
  { id: "uploadthing", name: "UploadThing", category: "apis-services" },
  { id: "algolia", name: "Algolia", category: "apis-services" },
  { id: "sentry", name: "Sentry", category: "apis-services" },
  { id: "posthog", name: "PostHog", category: "apis-services" },
  { id: "segment", name: "Segment", category: "apis-services" },
  { id: "mixpanel", name: "Mixpanel", category: "apis-services" },
];

export const CATEGORY_LABELS: Record<TechCategory, string> = {
  "languages": "Programming Languages",
  "frontend-frameworks": "Frontend Frameworks",
  "frontend-styling": "Styling & UI Libraries",
  "backend-frameworks": "Backend Frameworks",
  "backend-runtime": "Backend Runtime & APIs",
  "database": "Databases",
  "database-tools": "Database Tools & BaaS",
  "mobile-native": "Mobile - Native",
  "mobile-cross-platform": "Mobile - Cross-Platform",
  "cloud-hosting": "Cloud & Hosting",
  "devops": "DevOps & CI/CD",
  "ai-ml": "AI & Machine Learning",
  "authentication": "Authentication",
  "payments": "Payments & Billing",
  "apis-services": "APIs & Services",
};

export function getTechnologiesByCategory(): Record<TechCategory, Technology[]> {
  const grouped: Record<TechCategory, Technology[]> = {
    "languages": [],
    "frontend-frameworks": [],
    "frontend-styling": [],
    "backend-frameworks": [],
    "backend-runtime": [],
    "database": [],
    "database-tools": [],
    "mobile-native": [],
    "mobile-cross-platform": [],
    "cloud-hosting": [],
    "devops": [],
    "ai-ml": [],
    "authentication": [],
    "payments": [],
    "apis-services": [],
  };

  TECHNOLOGIES.forEach((tech) => {
    grouped[tech.category].push(tech);
  });

  return grouped;
}
