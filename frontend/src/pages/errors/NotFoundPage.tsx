import { Link } from "react-router";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-center">
      <h1 className="text-7xl font-bold text-primary">404</h1>

      <h2 className="text-xl font-semibold">
        Không tìm thấy trang
      </h2>

      <p className="text-sm text-muted-foreground">
        Trang bạn truy cập không tồn tại hoặc đã được di chuyển.
      </p>

      <Button asChild>
        <Link to="/dashboard">Về trang tổng quan</Link>
      </Button>
    </main>
  );
}
