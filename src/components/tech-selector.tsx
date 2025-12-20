"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  TECHNOLOGIES,
  CATEGORY_LABELS,
  getTechnologiesByCategory,
  type TechCategory,
} from "@/lib/technologies";

interface TechSelectorProps {
  selectedTech: string[];
  onSelectionChange: (selected: string[]) => void;
}

export function TechSelector({
  selectedTech,
  onSelectionChange,
}: TechSelectorProps) {
  const [expandedCategory, setExpandedCategory] = useState<TechCategory | null>(
    "languages"
  );

  const techByCategory = getTechnologiesByCategory();

  const toggleTech = (techId: string) => {
    if (selectedTech.includes(techId)) {
      onSelectionChange(selectedTech.filter((t) => t !== techId));
    } else {
      onSelectionChange([...selectedTech, techId]);
    }
  };

  const getTechName = (techId: string) => {
    return TECHNOLOGIES.find((t) => t.id === techId)?.name || techId;
  };

  return (
    <div className="space-y-6">
      {/* Selected Technologies Display */}
      {selectedTech.length > 0 && (
        <div className="p-4 rounded-lg bg-[#313337] border border-[#474A50]">
          <p className="text-sm text-[#727780] mb-3">
            Selected Technologies ({selectedTech.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {selectedTech.map((techId) => (
              <Badge
                key={techId}
                className="bg-[#474A50] hover:bg-[#36383D] text-[#B8BBC0] cursor-pointer transition-colors"
                onClick={() => toggleTech(techId)}
              >
                {getTechName(techId)}
                <svg
                  className="w-3 h-3 ml-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Category Accordions */}
      <div className="space-y-3">
        {(Object.keys(techByCategory) as TechCategory[]).map((category) => (
          <Card
            key={category}
            className="bg-[#313337] border-[#474A50] overflow-hidden"
          >
            <CardHeader
              className="cursor-pointer hover:bg-[#36383D] transition-colors py-3"
              onClick={() =>
                setExpandedCategory(
                  expandedCategory === category ? null : category
                )
              }
            >
              <div className="flex items-center justify-between">
                <CardTitle className="text-base text-[#B8BBC0]">
                  {CATEGORY_LABELS[category]}
                </CardTitle>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#727780]">
                    {
                      techByCategory[category].filter((t) =>
                        selectedTech.includes(t.id)
                      ).length
                    }{" "}
                    / {techByCategory[category].length}
                  </span>
                  <svg
                    className={`w-4 h-4 text-[#727780] transition-transform ${
                      expandedCategory === category ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </CardHeader>

            {expandedCategory === category && (
              <CardContent className="pt-0 pb-4">
                <div className="flex flex-wrap gap-2">
                  {techByCategory[category].map((tech) => {
                    const isSelected = selectedTech.includes(tech.id);
                    return (
                      <Button
                        key={tech.id}
                        variant={isSelected ? "default" : "outline"}
                        size="sm"
                        onClick={() => toggleTech(tech.id)}
                        className={
                          isSelected
                            ? "bg-[#727780] text-[#1B1C1E] hover:bg-[#B8BBC0]"
                            : "border-[#474A50] text-[#B8BBC0] hover:bg-[#474A50] hover:text-[#B8BBC0]"
                        }
                      >
                        {tech.name}
                      </Button>
                    );
                  })}
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
