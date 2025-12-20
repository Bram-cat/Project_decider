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

  const prompt = `You are an elite Micro-SaaS product strategist and indie hacker mentor who has helped launch 100+ successful SaaS products. Your specialty is identifying niche, high-margin opportunities that solo developers can build and monetize quickly.

Based on the following developer profile, suggest 5 HIGHLY SPECIFIC and UNIQUE monetizable Micro-SaaS ideas.

Developer Profile:
- Technologies they know: ${technologies.join(", ")}
${githubUsername ? `- GitHub Username: ${githubUsername}` : ""}
${githubData ? `- GitHub Analysis:\n${githubData}` : ""}

CRITICAL REQUIREMENTS:
1. Each idea MUST solve a SPECIFIC, PAINFUL problem that people actively pay to solve
2. Ideas must be NICHE - not generic. "Invoice software" is bad. "Invoice software for YouTube content creators" is good.
3. Each idea should have a clear path to first paying customer within 30 days
4. Ideas must be differentiated from existing solutions - find gaps in the market
5. Focus on B2B where possible (businesses pay more than consumers)

AVOID GENERIC IDEAS LIKE:
❌ "Task management app" - too competitive
❌ "Social media scheduler" - too crowded
❌ "Generic analytics dashboard" - too vague
❌ "Blog platform" - commoditized

PREFER NICHE IDEAS LIKE:
✅ "Usage-based billing calculator for API companies"
✅ "Testimonial collection tool for SaaS landing pages"
✅ "Changelog page generator with email notifications"
✅ "Waitlist page builder with referral tracking"
✅ "API documentation hosting for indie developers"

For each SaaS idea, provide:
1. A memorable, brandable product name (2 words max, easy to spell)
2. A compelling one-liner that explains the value (format: "X for Y" or "verb + outcome")
3. Deep monetization analysis:
   - Why businesses will pay monthly for this
   - Suggested pricing tiers (Free, Pro, Team)
   - Estimated market size and competition level
4. Difficulty based on their actual tech stack
5. Realistic MVP timeline (2-6 weeks for a motivated developer)
6. Tech stack using ONLY technologies they know - no extras
7. Revenue potential with reasoning ($500-$50k MRR based on niche size)
8. SPECIFIC target customer (job title + company type + pain point)
9. 4-6 MVP features that deliver immediate value

Return your response as a valid JSON array with this exact structure (no markdown, just pure JSON):
[
  {
    "id": "unique-id-1",
    "title": "ProductName",
    "description": "Compelling one-liner value proposition",
    "whyMonetizable": "Deep analysis: pain point severity, willingness to pay, market size, competition gaps, pricing strategy",
    "difficulty": "beginner",
    "estimatedTimeToMVP": "X weeks",
    "techStack": ["tech1", "tech2"],
    "potentialRevenue": "$X-$Y MRR (with reasoning)",
    "targetAudience": "Specific person: Job title at company type facing specific pain",
    "keyFeatures": ["feature1", "feature2", "feature3", "feature4"]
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
): Promise<{ description: string; imageBase64: string | null }> {
  try {
    // First generate a detailed description
    const textModel = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const descriptionPrompt = `Create a brief, focused description (2-3 sentences) of what the main dashboard of "${idea.title}" would look like.
Focus on: the layout, key UI components, and the primary action a user would take.
Target audience: ${idea.targetAudience}
Key features to show: ${idea.keyFeatures.slice(0, 3).join(", ")}`;

    const descResult = await textModel.generateContent(descriptionPrompt);
    const description = descResult.response.text();

    // Now generate an actual image using Gemini's Imagen model
    let imageBase64: string | null = null;

    try {
      // Use Imagen 3 model for image generation
      const imageModel = genAIImage.getGenerativeModel({ model: "imagen-3.0-generate-002" });

      const imagePrompt = `A clean, modern SaaS web application dashboard screenshot for "${idea.title}".
Professional UI design with:
- Clean sidebar navigation on the left with icons
- Header bar with user avatar and notifications
- Main content area with cards showing metrics and data
- Modern color scheme with blues, whites, and subtle gradients
- Rounded corners and subtle shadows
- Clean typography and proper spacing
Style: Minimalist, professional, high-fidelity UI mockup, dribbble quality, figma design`;

      const imageResult = await imageModel.generateContent(imagePrompt);
      const response = imageResult.response;

      // Check if we have image data in the response
      if (response.candidates && response.candidates[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData?.data) {
            imageBase64 = part.inlineData.data;
            break;
          }
        }
      }
    } catch (imageError) {
      console.error("Image generation failed, falling back to description only:", imageError);
      // Image generation failed, but we still have the description
    }

    return { description, imageBase64 };
  } catch (error) {
    console.error("Failed to generate mockup:", error);
    return { description: "Failed to generate UI mockup description.", imageBase64: null };
  }
}
