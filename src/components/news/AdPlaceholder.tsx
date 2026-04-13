import { cn } from "@/src/lib/utils";

interface AdPlaceholderProps {
  className?: string;
  slot?: string;
  format?: 'horizontal' | 'vertical' | 'rectangle';
}

export function AdPlaceholder({ className, slot = "1234567890", format = 'horizontal' }: AdPlaceholderProps) {
  const formatClasses = {
    horizontal: "h-24 w-full",
    vertical: "h-[600px] w-[160px]",
    rectangle: "h-[250px] w-[300px]"
  };

  return (
    <div className={cn(
      "bg-muted flex flex-col items-center justify-center border-2 border-dashed border-muted-foreground/20 rounded-lg overflow-hidden",
      formatClasses[format],
      className
    )}>
      <span className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">إعلان</span>
      <div className="text-xs text-muted-foreground/50 font-mono">Ad Slot: {slot}</div>
      <div className="text-[10px] text-muted-foreground/30 mt-2 italic">مساحة إعلانية مخصصة لأدسنس</div>
    </div>
  );
}
