export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  created_at: string;
  updated_at: string;
  pushed_at: string;
  size: number;
}

export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface LanguageStats {
  [language: string]: number;
}

export interface GitHubAnalysis {
  user: GitHubUser;
  repos: GitHubRepo[];
  topLanguages: { language: string; percentage: number; bytes: number }[];
  totalStars: number;
  topics: string[];
  recentActivity: {
    reposUpdatedLastMonth: number;
    mostActiveRepo: string | null;
  };
}

const GITHUB_API_BASE = "https://api.github.com";

async function githubFetch<T>(
  endpoint: string,
  accessToken?: string
): Promise<T> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "DevLaunch-App",
  };

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  } else if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const response = await fetch(`${GITHUB_API_BASE}${endpoint}`, { headers });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`GitHub API error: ${response.status} - ${error}`);
  }

  return response.json();
}

export async function fetchGitHubUser(
  username: string,
  accessToken?: string
): Promise<GitHubUser> {
  return githubFetch<GitHubUser>(`/users/${username}`, accessToken);
}

export async function fetchUserRepos(
  username: string,
  accessToken?: string
): Promise<GitHubRepo[]> {
  const repos = await githubFetch<GitHubRepo[]>(
    `/users/${username}/repos?per_page=100&sort=updated&type=owner`,
    accessToken
  );

  return repos.filter((repo) => !repo.name.includes(".github"));
}

export async function fetchRepoLanguages(
  owner: string,
  repo: string,
  accessToken?: string
): Promise<LanguageStats> {
  return githubFetch<LanguageStats>(
    `/repos/${owner}/${repo}/languages`,
    accessToken
  );
}

export async function analyzeGitHubProfile(
  username: string,
  accessToken?: string
): Promise<GitHubAnalysis> {
  const [user, repos] = await Promise.all([
    fetchGitHubUser(username, accessToken),
    fetchUserRepos(username, accessToken),
  ]);

  // Aggregate language stats from all repos
  const languageTotals: LanguageStats = {};
  const topRepos = repos.slice(0, 20); // Limit to avoid rate limits

  await Promise.all(
    topRepos.map(async (repo) => {
      try {
        const languages = await fetchRepoLanguages(
          username,
          repo.name,
          accessToken
        );
        Object.entries(languages).forEach(([lang, bytes]) => {
          languageTotals[lang] = (languageTotals[lang] || 0) + bytes;
        });
      } catch {
        // Skip repos with no language data
      }
    })
  );

  // Calculate percentages
  const totalBytes = Object.values(languageTotals).reduce(
    (sum, bytes) => sum + bytes,
    0
  );
  const topLanguages = Object.entries(languageTotals)
    .map(([language, bytes]) => ({
      language,
      bytes,
      percentage: totalBytes > 0 ? (bytes / totalBytes) * 100 : 0,
    }))
    .sort((a, b) => b.bytes - a.bytes)
    .slice(0, 10);

  // Aggregate topics
  const topicsSet = new Set<string>();
  repos.forEach((repo) => {
    repo.topics?.forEach((topic) => topicsSet.add(topic));
  });

  // Calculate stars
  const totalStars = repos.reduce(
    (sum, repo) => sum + repo.stargazers_count,
    0
  );

  // Recent activity analysis
  const oneMonthAgo = new Date();
  oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);

  const recentRepos = repos.filter(
    (repo) => new Date(repo.pushed_at) > oneMonthAgo
  );

  const mostActiveRepo = recentRepos.length > 0 ? recentRepos[0].name : null;

  return {
    user,
    repos,
    topLanguages,
    totalStars,
    topics: Array.from(topicsSet).slice(0, 20),
    recentActivity: {
      reposUpdatedLastMonth: recentRepos.length,
      mostActiveRepo,
    },
  };
}

export function formatAnalysisForAI(analysis: GitHubAnalysis): string {
  const { user, topLanguages, totalStars, topics, recentActivity, repos } =
    analysis;

  return `
GitHub Profile Analysis for ${user.login}:

**Developer Profile:**
- Name: ${user.name || user.login}
- Bio: ${user.bio || "No bio provided"}
- Public Repositories: ${user.public_repos}
- Total Stars: ${totalStars}
- Followers: ${user.followers}
- Account Age: ${new Date(user.created_at).getFullYear()} (${new Date().getFullYear() - new Date(user.created_at).getFullYear()} years)

**Technical Skills (Top Languages by Code Volume):**
${topLanguages.map((l) => `- ${l.language}: ${l.percentage.toFixed(1)}%`).join("\n")}

**Areas of Interest (Topics):**
${topics.length > 0 ? topics.join(", ") : "No topics specified"}

**Recent Activity:**
- Repos updated in last month: ${recentActivity.reposUpdatedLastMonth}
- Most active project: ${recentActivity.mostActiveRepo || "None"}

**Notable Projects:**
${repos
  .slice(0, 5)
  .map(
    (r) =>
      `- ${r.name}: ${r.description || "No description"} (${r.stargazers_count} stars, ${r.language || "Unknown"})`
  )
  .join("\n")}
`.trim();
}
