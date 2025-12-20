"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import type { ProjectIdea, ProjectAssets } from "@/types";

interface AssetModalProps {
  isOpen: boolean;
  onClose: () => void;
  idea: ProjectIdea;
  assets: ProjectAssets | null;
  isLoading: boolean;
}

type TabType = "mockup" | "readme" | "boilerplate";

export function AssetModal({
  isOpen,
  onClose,
  idea,
  assets,
  isLoading,
}: AssetModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>("mockup");

  if (!isOpen) return null;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-4xl max-h-[90vh] m-4 overflow-hidden rounded-xl bg-[#1B1C1E] border border-[#474A50] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#474A50]">
          <div>
            <h2 className="text-xl font-semibold text-[#B8BBC0]">{idea.title}</h2>
            <p className="text-sm text-[#727780] mt-1">
              Project Assets & Boilerplate
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-[#727780] hover:text-[#B8BBC0] transition-colors"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 p-4 border-b border-[#474A50] bg-[#313337]">
          <TabButton
            active={activeTab === "mockup"}
            onClick={() => setActiveTab("mockup")}
          >
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
            UI Mockup
          </TabButton>
          <TabButton
            active={activeTab === "readme"}
            onClick={() => setActiveTab("readme")}
          >
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            README
          </TabButton>
          <TabButton
            active={activeTab === "boilerplate"}
            onClick={() => setActiveTab("boilerplate")}
          >
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Start Coding
          </TabButton>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {isLoading ? (
            <AssetLoadingSkeleton />
          ) : assets ? (
            <>
              {activeTab === "mockup" && (
                <div className="space-y-4">
                  {/* AI Generated Image */}
                  {assets.uiMockupImage && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-green-400 border-green-500/50">
                          AI Generated UI Mockup
                        </Badge>
                      </div>
                      <Card className="bg-[#313337] border-[#474A50] overflow-hidden">
                        <CardContent className="p-0">
                          <div className="relative w-full aspect-video bg-[#1B1C1E] flex items-center justify-center">
                            <img
                              src={assets.uiMockupImage}
                              alt={`UI Mockup for ${idea.title}`}
                              className="w-full h-full object-contain"
                            />
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}

                  {/* Description */}
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-[#B8BBC0] border-[#727780]">
                      {assets.uiMockupImage ? "UI Description" : "UI Mockup Description"}
                    </Badge>
                  </div>
                  <Card className="bg-[#313337] border-[#474A50]">
                    <CardContent className="pt-6">
                      <p className="text-[#B8BBC0] whitespace-pre-wrap leading-relaxed">
                        {assets.uiMockup}
                      </p>
                    </CardContent>
                  </Card>

                  {/* Note if no image was generated */}
                  {!assets.uiMockupImage && (
                    <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                      <p className="text-yellow-400/80 text-sm">
                        Image generation is available when using the Imagen API. The description above can be used with any image generation tool.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "readme" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-[#B8BBC0] border-[#727780]">
                      README.md
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(assets.readme)}
                      className="text-[#727780] border-[#474A50] hover:text-[#B8BBC0] hover:bg-[#36383D]"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                      </svg>
                      Copy
                    </Button>
                  </div>
                  <Card className="bg-[#313337] border-[#474A50]">
                    <CardContent className="pt-6">
                      <pre className="text-sm text-[#B8BBC0] whitespace-pre-wrap font-mono overflow-x-auto">
                        {assets.readme}
                      </pre>
                    </CardContent>
                  </Card>
                </div>
              )}

              {activeTab === "boilerplate" && (
                <div className="space-y-6">
                  {/* Command */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-green-400 border-green-500/50">
                        Quick Start Command
                      </Badge>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(assets.boilerplateCommand)}
                        className="text-[#727780] border-[#474A50] hover:text-[#B8BBC0] hover:bg-[#36383D]"
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                        </svg>
                        Copy
                      </Button>
                    </div>
                    <div className="bg-[#1B1C1E] rounded-lg p-4 border border-[#474A50]">
                      <code className="text-green-400 text-sm font-mono">
                        {assets.boilerplateCommand}
                      </code>
                    </div>
                  </div>

                  <Separator className="bg-[#474A50]" />

                  {/* File Structure */}
                  <div className="space-y-4">
                    <Badge variant="outline" className="text-[#B8BBC0] border-[#727780]">
                      Suggested File Structure
                    </Badge>
                    <Card className="bg-[#313337] border-[#474A50]">
                      <CardContent className="pt-6">
                        <pre className="text-sm text-[#B8BBC0] font-mono whitespace-pre">
                          {assets.fileStructure}
                        </pre>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-[#727780]">Failed to load assets. Please try again.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function TabButton({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
        active
          ? "bg-[#727780] text-[#1B1C1E]"
          : "text-[#727780] hover:text-[#B8BBC0] hover:bg-[#36383D]"
      }`}
    >
      {children}
    </button>
  );
}

function AssetLoadingSkeleton() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Skeleton className="h-5 w-24 bg-[#474A50]" />
      </div>
      <Card className="bg-[#313337] border-[#474A50]">
        <CardContent className="pt-6 space-y-3">
          <Skeleton className="h-4 w-full bg-[#474A50]" />
          <Skeleton className="h-4 w-5/6 bg-[#474A50]" />
          <Skeleton className="h-4 w-4/6 bg-[#474A50]" />
          <Skeleton className="h-4 w-full bg-[#474A50]" />
          <Skeleton className="h-4 w-3/4 bg-[#474A50]" />
        </CardContent>
      </Card>
    </div>
  );
}
