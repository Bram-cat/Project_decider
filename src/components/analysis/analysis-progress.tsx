"use client";

import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import type { AnalysisProgress as AnalysisProgressType } from "@/types";

interface AnalysisProgressProps {
  progress: AnalysisProgressType;
}

const stepLabels = {
  fetching: "Fetching Profile",
  "analyzing-languages": "Analyzing Languages",
  "analyzing-repos": "Examining Repositories",
  "generating-ideas": "Generating Ideas",
  complete: "Complete",
};

const stepIcons = {
  fetching: (
    <svg
      className="w-5 h-5 animate-spin"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
      />
    </svg>
  ),
  "analyzing-languages": (
    <svg
      className="w-5 h-5 animate-pulse"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
      />
    </svg>
  ),
  "analyzing-repos": (
    <svg
      className="w-5 h-5 animate-pulse"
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
  ),
  "generating-ideas": (
    <svg
      className="w-5 h-5 animate-bounce"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
      />
    </svg>
  ),
  complete: (
    <svg
      className="w-5 h-5 text-green-500"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 13l4 4L19 7"
      />
    </svg>
  ),
};

export function AnalysisProgress({ progress }: AnalysisProgressProps) {
  return (
    <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-xl">
      <CardContent className="pt-6">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="text-violet-400">{stepIcons[progress.step]}</div>
            <div>
              <h3 className="text-lg font-semibold text-white">
                {stepLabels[progress.step]}
              </h3>
              <p className="text-sm text-gray-400">{progress.message}</p>
            </div>
          </div>

          <div className="space-y-2">
            <Progress value={progress.progress} className="h-2 bg-gray-700" />
            <p className="text-xs text-gray-500 text-right">
              {progress.progress}%
            </p>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {(Object.keys(stepLabels) as Array<keyof typeof stepLabels>)
              .filter((step) => step !== "complete")
              .map((step, index) => {
                const stepOrder = [
                  "fetching",
                  "analyzing-languages",
                  "analyzing-repos",
                  "generating-ideas",
                ];
                const currentIndex = stepOrder.indexOf(progress.step);
                const stepIndex = stepOrder.indexOf(step);
                const isComplete =
                  stepIndex < currentIndex || progress.step === "complete";
                const isCurrent = step === progress.step;

                return (
                  <div
                    key={step}
                    className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                      isCurrent
                        ? "bg-violet-500/20 border border-violet-500/50"
                        : isComplete
                          ? "bg-green-500/10 border border-green-500/30"
                          : "bg-gray-700/30 border border-gray-700"
                    }`}
                  >
                    <span className="text-xs text-gray-400 text-center">
                      Step {index + 1}
                    </span>
                    <span
                      className={`text-[10px] text-center mt-1 ${isCurrent ? "text-violet-300" : isComplete ? "text-green-400" : "text-gray-500"}`}
                    >
                      {stepLabels[step]}
                    </span>
                  </div>
                );
              })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
