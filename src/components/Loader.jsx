import React from "react";

export default function Loader({ fullscreen = false, size = "md", text = "" }) {
  const sizes = { sm: "w-5 h-5", md: "w-8 h-8", lg: "w-12 h-12" };

  const spinner = (
    <div className="flex flex-col items-center gap-3">
      <div className={`${sizes[size]} relative`}>
        <div className="absolute inset-0 border-2 border-slate-soft rounded-sm" />
        <div className="absolute inset-0 border-2 border-transparent border-t-amber-DEFAULT rounded-sm animate-spin" />
      </div>
      {text && <p className="font-mono text-xs text-slate-mid">{text}</p>}
    </div>
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 bg-cream flex items-center justify-center z-50">
        {spinner}
      </div>
    );
  }

  return spinner;
}

// Skeleton card for loading states
export function JobCardSkeleton() {
  return (
    <div className="bg-white border border-slate-soft rounded-sm p-6">
      <div className="flex items-start gap-3 mb-4">
        <div className="w-11 h-11 rounded-sm skeleton flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-24 skeleton rounded" />
          <div className="h-4 w-48 skeleton rounded" />
        </div>
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-3 w-full skeleton rounded" />
        <div className="h-3 w-4/5 skeleton rounded" />
      </div>
      <div className="flex gap-2 mb-4">
        <div className="h-6 w-20 skeleton rounded" />
        <div className="h-6 w-16 skeleton rounded" />
      </div>
      <div className="flex justify-between">
        <div className="h-3 w-24 skeleton rounded" />
        <div className="h-3 w-12 skeleton rounded" />
      </div>
    </div>
  );
}