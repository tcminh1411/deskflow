import { useState } from "react";
import axios from "axios";
import { Server, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiClient } from "@/api/client";
import type { ApiError } from "@/api/types";

export function ApiConnectionTest() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [success, setSuccess] = useState(false);

  async function checkConnection() {
    setLoading(true);
    setResult("");
    setSuccess(false);

    try {
      await apiClient.get("/sanctum/csrf-cookie");

      const response = await apiClient.get("/api/v1/me", {
        validateStatus: (status) => status === 200 || status === 401,
      });

      if (response.status === 200) {
        setResult("Kết nối thành công. Đã đăng nhập.");
        setSuccess(true);
      } else if (response.data?.code === "UNAUTHENTICATED") {
        setResult("Kết nối thành công. Chưa đăng nhập.");
        setSuccess(true);
      } else {
        setResult("Phản hồi API không đúng định dạng.");
      }
    } catch (error) {
      if (axios.isAxiosError<ApiError>(error)) {
        setResult(
          error.response?.data?.message ??
            "Không thể kết nối backend. Kiểm tra Docker và CORS."
        );
      } else {
        setResult("Đã xảy ra lỗi không xác định.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mt-5 rounded-xl border bg-card p-5">
      <div className="mb-4 flex items-center gap-2">
        <Server className="size-5 text-primary" />
        <h2 className="font-semibold">Kết nối Backend</h2>
      </div>

      <Button onClick={checkConnection} disabled={loading}>
        {loading && <LoaderCircle className="size-4 animate-spin" />}
        {loading ? "Đang kiểm tra..." : "Kiểm tra kết nối"}
      </Button>

      {result && (
        <p className={`mt-3 text-sm ${
          success ? "text-emerald-700" : "text-red-600"
        }`}>
          {result}
        </p>
      )}
    </section>
  );
}
