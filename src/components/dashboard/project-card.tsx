"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { ProjectIdea, ProjectAssets } from "@/types";
import { AssetModal } from "./asset-modal";

interface ProjectCardProps {
  idea: ProjectIdea;
}

const difficultyColors = {
  beginner: "bg-green-500/20 text-green-400 border-green-500/30",
  intermediate: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  advanced: "bg-red-500/20 text-red-400 border-red-500/30",
};

export function ProjectCard({ idea }: ProjectCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [assets, setAssets] = useState<ProjectAssets | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateAssets = async () => {
    setIsGenerating(true);
    setIsModalOpen(true);

    try {
      const response = await fetch("/api/ideas/assets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate assets");
      }

      const data = await response.json();
      setAssets(data.assets);
    } catch (error) {
      console.error("Error generating assets:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      <Card className="bg-[#313337] border-[#474A50] hover:border-[#727780] transition-colors">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div>
              <CardTitle className="text-[#B8BBC0] text-lg">{idea.title}</CardTitle>
              <CardDescription className="text-[#727780] mt-1">
                {idea.description}
              </CardDescription>
            </div>
            <Badge className={difficultyColors[idea.difficulty]}>
              {idea.difficulty}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Why Monetizable */}
          <div>
            <h4 className="text-xs font-medium text-[#727780] uppercase tracking-wider mb-1">
              Why It&apos;s Monetizable
            </h4>
            <p className="text-sm text-[#B8BBC0]">{idea.whyMonetizable}</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#36383D] rounded-lg p-3">
              <p className="text-xs text-[#727780]">Time to MVP</p>
              <p className="text-sm font-medium text-[#B8BBC0]">
                {idea.estimatedTimeToMVP}
              </p>
            </div>
            <div className="bg-[#36383D] rounded-lg p-3">
              <p className="text-xs text-[#727780]">Revenue Potential</p>
              <p className="text-sm font-medium text-green-400">
                {idea.potentialRevenue}
              </p>
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-xs font-medium text-[#727780] uppercase tracking-wider mb-2">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-1">
              {idea.techStack.map((tech) => (
                <Badge
                  key={tech}
                  variant="outline"
                  className="text-xs bg-[#36383D] text-[#B8BBC0] border-[#474A50]"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* Key Features */}
          <div>
            <h4 className="text-xs font-medium text-[#727780] uppercase tracking-wider mb-2">
              MVP Features
            </h4>
            <ul className="space-y-1">
              {idea.keyFeatures.slice(0, 3).map((feature, index) => (
                <li
                  key={index}
                  className="text-sm text-[#B8BBC0] flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#727780]" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            onClick={handleGenerateAssets}
            className="w-full bg-[#727780] text-[#1B1C1E] hover:bg-[#B8BBC0]"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            Generate Assets
          </Button>
        </CardFooter>
      </Card>

      <AssetModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        idea={idea}
        assets={assets}
        isLoading={isGenerating}
      />
    </>
  );
}

export function ProjectCardSkeleton() {
  return (
    <Card className="bg-[#313337] border-[#474A50]">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <Skeleton className="h-5 w-40 bg-[#474A50]" />
            <Skeleton className="h-4 w-64 bg-[#474A50]" />
          </div>
          <Skeleton className="h-5 w-20 bg-[#474A50]" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Skeleton className="h-16 bg-[#474A50]" />
        <div className="grid grid-cols-2 gap-3">
          <Skeleton className="h-14 bg-[#474A50] rounded-lg" />
          <Skeleton className="h-14 bg-[#474A50] rounded-lg" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-5 w-16 bg-[#474A50]" />
          <Skeleton className="h-5 w-20 bg-[#474A50]" />
          <Skeleton className="h-5 w-14 bg-[#474A50]" />
        </div>
      </CardContent>
      <CardFooter>
        <Skeleton className="h-10 w-full bg-[#474A50]" />
      </CardFooter>
    </Card>
  );
}
