import { GoogleGenerativeAI } from "@google/generative-ai";
import type { ProjectIdea, ProjectAssets } from "@/types";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || "");

export async function generateProjectIdeas(
  technologies: string[],
  githubUsername?: string,
  githubData?: string
): Promise<ProjectIdea[]> {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `You are a Micro-SaaS product strategist. Based on the following developer profile, suggest 5 monetizable project ideas they can realistically build.

Developer Profile:
- Technologies they know: ${technologies.join(", ")}
${githubUsername ? `- GitHub Username: ${githubUsername}` : ""}
${githubData ? `- GitHub Analysis:\n${githubData}` : ""}

For each idea, provide:
1. A catchy product name
2. A clear one-liner description
3. Why it's monetizable (market demand, pricing potential)
4. Difficulty level based on their current skills (beginner, intermediate, or advanced)
5. Estimated time to MVP
6. Tech stack recommendations using ONLY the technologies they already know
7. Potential monthly revenue range
8. Target audience
9. 3-5 key features for MVP

Focus on:
- Ideas that leverage their strongest technologies
- Realistic scope for a solo developer
- Ideas with proven market demand
- Problems that developers commonly face

Return your response as a valid JSON array with this exact structure (no markdown, just pure JSON):
[
  {
    "id": "unique-id-1",
    "title": "Product Name",
    "description": "One-liner description",
    "whyMonetizable": "Market reasoning",
    "difficulty": "beginner",
    "estimatedTimeToMVP": "X weeks",
    "techStack": ["tech1", "tech2"],
    "potentialRevenue": "$X-$Y/month",
    "targetAudience": "Who would buy this",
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
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `You are a senior full-stack developer helping bootstrap a Micro-SaaS project.

Project Details:
- Name: ${idea.title}
- Description: ${idea.description}
- Tech Stack: ${idea.techStack.join(", ")}
- Key Features: ${idea.keyFeatures.join(", ")}
- Target Audience: ${idea.targetAudience}
- Difficulty: ${idea.difficulty}

Generate the following assets:

1. **UI Mockup Description**: A detailed text description of the main dashboard/interface. Describe:
   - The overall layout (header, sidebar, main content area)
   - Key components and their placement
   - Important UI elements and interactions
   - Color scheme suggestions that fit the product

2. **Professional README**: A complete README.md with:
   - Project title and tagline
   - Key features list
   - Tech stack badges
   - Getting started instructions
   - Environment variables needed
   - Basic deployment guide
   - License section

3. **Boilerplate Command**: A single command to bootstrap the project using the tech stack

4. **File Structure**: A suggested project structure with key directories and files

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
