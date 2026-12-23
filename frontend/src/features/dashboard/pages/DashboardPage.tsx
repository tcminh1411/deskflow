import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { LayoutDashboard } from "lucide-react";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-3">
          <LayoutDashboard className="size-6 text-primary" />
          <h1 className="text-2xl font-bold">Tổng quan</h1>
        </div>

        <p className="mt-2 text-sm text-muted-foreground">
          Hệ thống quản lý yêu cầu hỗ trợ nội bộ DeskFlow
        </p>

        {import.meta.env.DEV && (
          <Button asChild className="mt-6">
            <Link to="/dev/components">Xem giao diện mẫu</Link>
          </Button>
        )}
      </div>
    </main>
  );
}
