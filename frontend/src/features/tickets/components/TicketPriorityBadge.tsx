import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { TicketPriority } from "../types/ticket";

type Props = {
  priority: TicketPriority;
};

const priorityConfig = {
  low: {
    label: "Thấp",
    color: "bg-slate-100 text-slate-700 border-slate-200",
  },
  medium: {
    label: "Trung bình",
    color: "bg-blue-50 text-blue-800 border-blue-200",
  },
  high: {
    label: "Cao",
    color: "bg-orange-50 text-orange-800 border-orange-200",
  },
  urgent: {
    label: "Khẩn cấp",
    color: "bg-red-50 text-red-800 border-red-200",
  },
} satisfies Record<TicketPriority, { label: string; color: string }>;

export function TicketPriorityBadge({ priority }: Props) {
  const config = priorityConfig[priority];

  return (
    <Badge
      variant="outline"
      className={cn(
        "inline-flex h-7 w-[100px] shrink-0 items-center justify-center",
        "rounded-full text-xs font-medium whitespace-nowrap",
        config.color,
      )}
    >
      {config.label}
    </Badge>
  );
}
