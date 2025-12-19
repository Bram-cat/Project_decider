"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import type { GitHubAnalysis } from "@/lib/github";

interface ProfileSummaryProps {
  analysis: GitHubAnalysis | null;
  isLoading?: boolean;
}

export function ProfileSummary({ analysis, isLoading }: ProfileSummaryProps) {
  if (isLoading) {
    return <ProfileSummarySkeleton />;
  }

  if (!analysis) {
    return null;
  }

  const { user, topLanguages, totalStars, topics, recentActivity } = analysis;

  return (
    <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-xl">
      <CardHeader>
        <div className="flex items-center gap-4">
          <Avatar className="w-16 h-16 border-2 border-violet-500">
            <AvatarImage src={user.avatar_url} alt={user.login} />
            <AvatarFallback className="bg-violet-600 text-white text-xl">
              {user.login.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-white text-xl">
              {user.name || user.login}
            </CardTitle>
            <CardDescription className="text-gray-400">
              @{user.login} {user.bio && `• ${user.bio}`}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <StatCard
            label="Repositories"
            value={user.public_repos}
            icon={
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                />
              </svg>
            }
          />
          <StatCard
            label="Total Stars"
            value={totalStars}
            icon={
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z" />
              </svg>
            }
          />
          <StatCard
            label="Active This Month"
            value={recentActivity.reposUpdatedLastMonth}
            icon={
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            }
          />
        </div>

        {/* Top Languages */}
        <div>
          <h4 className="text-sm font-medium text-gray-400 mb-3">
            Top Languages
          </h4>
          <div className="space-y-2">
            {topLanguages.slice(0, 5).map((lang) => (
              <div key={lang.language} className="flex items-center gap-3">
                <span className="text-sm text-white w-24 truncate">
                  {lang.language}
                </span>
                <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full"
                    style={{ width: `${Math.min(lang.percentage, 100)}%` }}
                  />
                </div>
                <span className="text-xs text-gray-500 w-12 text-right">
                  {lang.percentage.toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Topics */}
        {topics.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-3">
              Interests & Topics
            </h4>
            <div className="flex flex-wrap gap-2">
              {topics.slice(0, 10).map((topic) => (
                <Badge
                  key={topic}
                  variant="secondary"
                  className="bg-violet-500/20 text-violet-300 border-violet-500/30"
                >
                  {topic}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-gray-700/50 rounded-lg p-3 text-center">
      <div className="flex items-center justify-center gap-2 text-violet-400 mb-1">
        {icon}
        <span className="text-2xl font-bold text-white">{value}</span>
      </div>
      <span className="text-xs text-gray-400">{label}</span>
    </div>
  );
}

function ProfileSummarySkeleton() {
  return (
    <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-xl">
      <CardHeader>
        <div className="flex items-center gap-4">
          <Skeleton className="w-16 h-16 rounded-full bg-gray-700" />
          <div className="space-y-2">
            <Skeleton className="h-6 w-32 bg-gray-700" />
            <Skeleton className="h-4 w-48 bg-gray-700" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20 bg-gray-700 rounded-lg" />
          ))}
        </div>
        <div className="space-y-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-4 bg-gray-700" />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
