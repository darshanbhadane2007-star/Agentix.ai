import React from "react";

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: () => void;
  actionLabel?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  actionLabel
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl bg-surface border border-border">
      <div className="bg-surfaceHover border border-border rounded-2xl p-4 text-primary mb-4 shadow-inner">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-text mb-1">{title}</h3>
      <p className="text-sm text-textMuted max-w-sm mb-6">{description}</p>
      {action && actionLabel && (
        <button
          onClick={action}
          className="px-4 py-2 bg-primary hover:bg-primaryHover text-white text-sm font-medium rounded-lg transition-colors shadow-md shadow-primary/20"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}



