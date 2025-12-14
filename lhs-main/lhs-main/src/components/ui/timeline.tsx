import React from "react";
import { cn } from "@/lib/utils";

interface TimelineItemProps {
  year: string;
  title: string;
  children: React.ReactNode;
  isLast?: boolean;
}

export function TimelineItem({ year, title, children, isLast }: TimelineItemProps) {
  return (
    <div className="relative flex gap-6 pb-12 last:pb-0">
      {/* Line */}
      {!isLast && (
        <div className="absolute left-[19px] top-10 h-full w-px bg-border" />
      )}
      
      {/* Dot */}
      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-background text-sm font-bold text-primary shadow-sm">
        <div className="h-2.5 w-2.5 rounded-full bg-primary" />
      </div>

      <div className="flex flex-col gap-2 pt-1.5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
          <span className="font-display text-xl font-bold text-primary">{year}</span>
          <span className="hidden text-muted-foreground sm:inline">•</span>
          <h3 className="font-display text-lg font-semibold text-foreground">{title}</h3>
        </div>
        <div className="text-muted-foreground leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

export function Timeline({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("pl-2", className)}>
      {children}
    </div>
  );
}
