import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "h-11 w-full rounded-lg border border-input bg-card px-4 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground focus-visible:border-primary focus-visible:shadow-[0_0_12px_rgba(217,70,239,0.35)] disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { Input };