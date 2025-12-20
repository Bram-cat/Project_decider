import { GoogleGenerativeAI } from "@google/generative-ai";
import type { ProjectIdea, ProjectAssets } from "@/types";

// Text generation API
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || "");

// Image generation API (separate key)
const genAIImage = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY_IMAGE || process.env.GOOGLE_GEMINI_API_KEY || "");

export async function generateProjectIdeas(
  technologies: string[],
  githubUsername?: string,
  githubData?: string
): Promise<ProjectIdea[]> {
  // Use gemini-2.0-flash or gemini-1.5-pro as fallback
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `You are an expert Micro-SaaS and Software-as-a-Service product strategist. Based on the following developer profile, suggest 5 MONETIZABLE SaaS (Software as a Service) project ideas they can realistically build.

IMPORTANT: These must be SaaS products - subscription-based web applications that solve real business problems. NOT mobile apps, NOT desktop apps, NOT games, NOT utilities. Pure SaaS business ideas.

Developer Profile:
- Technologies they know: ${technologies.join(", ")}
${githubUsername ? `- GitHub Username: ${githubUsername}` : ""}
${githubData ? `- GitHub Analysis:\n${githubData}` : ""}

For each SaaS idea, provide:
1. A catchy SaaS product name (like "Notion", "Slack", "Calendly")
2. A clear one-liner value proposition
3. Why it's monetizable (recurring revenue potential, pricing tiers, market size)
4. Difficulty level based on their current skills (beginner, intermediate, or advanced)
5. Estimated time to MVP (be realistic - 2-8 weeks for a solo developer)
6. Tech stack recommendations using ONLY the technologies they already know
7. Potential monthly recurring revenue (MRR) range
8. Target B2B or B2C audience with specifics
9. 3-5 core features for a sellable MVP

Focus on:
- SaaS ideas with proven market demand (look at existing successful SaaS for inspiration)
- Ideas suitable for subscription/recurring revenue models
- Problems that businesses or professionals pay to solve
- Features that can be built with their tech stack
- Realistic scope for a solo developer MVP

SaaS Categories to consider:
- Developer tools & productivity
- Marketing & analytics
- Sales & CRM
- Content management
- Workflow automation
- Team collaboration
- Customer support
- Scheduling & booking
- Invoice & billing
- HR & recruiting

Return your response as a valid JSON array with this exact structure (no markdown, just pure JSON):
[
  {
    "id": "unique-id-1",
    "title": "SaaS Product Name",
    "description": "One-liner value proposition",
    "whyMonetizable": "Recurring revenue reasoning and market demand",
    "difficulty": "beginner",
    "estimatedTimeToMVP": "X weeks",
    "techStack": ["tech1", "tech2"],
    "potentialRevenue": "$X-$Y MRR",
    "targetAudience": "Specific B2B or B2C audience",
    "keyFeatures": ["feature1", "feature2", "feature3"]
  }
]`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  // Parse JSON from response
  let ideas: ProjectIdea[];
  try {
    // Try to extract JSON from potential markdown code blocks
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      ideas = JSON.parse(jsonMatch[0]);
    } else {
      ideas = JSON.parse(text);
    }
  } catch (error) {
    console.error("Failed to parse Gemini response:", text);
    throw new Error("Failed to parse AI response");
  }

  return ideas;
}

export async function generateProjectAssets(
  idea: ProjectIdea
): Promise<ProjectAssets> {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `You are a senior full-stack developer helping bootstrap a Micro-SaaS project.

Project Details:
- Name: ${idea.title}
- Description: ${idea.description}
- Tech Stack: ${idea.techStack.join(", ")}
- Key Features: ${idea.keyFeatures.join(", ")}
- Target Audience: ${idea.targetAudience}
- Difficulty: ${idea.difficulty}

Generate the following assets for this SaaS product:

1. **UI Mockup Description**: A detailed text description of the main SaaS dashboard/interface. Describe:
   - The overall layout (navigation, sidebar, main content area, header with user menu)
   - Key SaaS components (dashboard widgets, data tables, charts, action buttons)
   - User onboarding elements
   - Important UI elements for the core features
   - Modern SaaS design patterns (cards, modals, notifications)
   - Suggested color scheme that feels professional and trustworthy

2. **Professional README**: A complete README.md with:
   - Project title and SaaS tagline
   - Problem statement and solution
   - Key features list with descriptions
   - Tech stack badges
   - Getting started instructions (local development)
   - Environment variables needed
   - Database setup
   - Deployment guide for Vercel/Railway
   - Pricing model suggestions
   - License section

3. **Boilerplate Command**: A single command to bootstrap the project using the tech stack (prefer Next.js starters with the appropriate tools)

4. **File Structure**: A production-ready SaaS project structure with:
   - API routes for core features
   - Database models/schema
   - Authentication setup
   - Billing/subscription placeholders
   - Key feature directories

Return as valid JSON (no markdown code blocks):
{
  "uiMockup": "Detailed UI description...",
  "readme": "# Project Name\\n\\n...",
  "boilerplateCommand": "npx create-next-app...",
  "fileStructure": "project/\\n├── src/\\n│   ├── ..."
}`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  let assets: ProjectAssets;
  try {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      assets = JSON.parse(jsonMatch[0]);
    } else {
      assets = JSON.parse(text);
    }
  } catch (error) {
    console.error("Failed to parse Gemini response:", text);
    throw new Error("Failed to parse AI response");
  }

  return assets;
}

export async function generateMockupImage(
  idea: ProjectIdea
): Promise<string | null> {
  try {
    // Use Gemini's model for description generation
    const model = genAIImage.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `Create a detailed description of a modern SaaS dashboard UI mockup for "${idea.title}".

The dashboard should include:
- A clean, professional header with the product logo "${idea.title}" and user avatar
- A sidebar navigation with icons for: Dashboard, ${idea.keyFeatures.slice(0, 3).join(", ")}, Settings
- Main content area showing key metrics as cards
- A data visualization chart or table related to the core functionality
- Action buttons and call-to-action elements
- Modern design with rounded corners, subtle shadows, and a color scheme of blues and whites

Target audience: ${idea.targetAudience}

Describe this mockup in vivid detail so an artist could recreate it.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const description = response.text();

    // For now, return the detailed description
    // In the future, this can be connected to an actual image generation API
    return description;
  } catch (error) {
    console.error("Failed to generate mockup:", error);
    return null;
  }
}
