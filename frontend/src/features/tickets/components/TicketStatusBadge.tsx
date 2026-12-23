import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { TicketStatus } from "../types/ticket";

type Props = {
  status: TicketStatus;
};

const statusConfig = {
  open: {
    label: "Chờ nhận",
    color: "bg-orange-50 text-orange-800 border-orange-200",
  },
  assigned: {
    label: "Đã phân công",
    color: "bg-blue-50 text-blue-800 border-blue-200",
  },
  in_progress: {
    label: "Đang xử lý",
    color: "bg-violet-50 text-violet-800 border-violet-200",
  },
  resolved: {
    label: "Chờ xác nhận",
    color: "bg-cyan-50 text-cyan-800 border-cyan-200",
  },
  closed: {
    label: "Đã đóng",
    color: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  cancelled: {
    label: "Đã hủy",
    color: "bg-slate-100 text-slate-700 border-slate-200",
  },
} satisfies Record<TicketStatus, { label: string; color: string }>;

export function TicketStatusBadge({ status }: Props) {
  const config = statusConfig[status];

  return (
    <Badge
      variant="outline"
      className={cn(
        "inline-flex h-7 w-[124px] shrink-0 items-center justify-center",
        "rounded-full whitespace-nowrap text-xs font-medium",
        config.color,
      )}
    >
      {config.label}
    </Badge>
  );
}
