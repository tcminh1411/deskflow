import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Server, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiClient } from "@/api/client";
import type { ApiError } from "@/api/types";

export function ApiConnectionTest() {
  const {
    data,
    error,
    isFetching: loading,
    isSuccess: success,
    refetch,
  } = useQuery({
    queryKey: ["dev", "api-connection"],
    queryFn: async ({ signal }) => {
      await apiClient.get("/sanctum/csrf-cookie", { signal });

      const response = await apiClient.get("/api/v1/me", {
        signal,
        validateStatus: (status) => status === 200 || status === 401,
      });

      if (response.status === 200 && response.data?.data?.id != null) {
        return "Kết nối thành công. Đã đăng nhập.";
      }

      if (
        response.status === 401 &&
        response.data?.code === "UNAUTHENTICATED"
      ) {
        return "Kết nối thành công. Chưa đăng nhập.";
      }

      throw new Error("Phản hồi API không đúng định dạng.");
    },
    enabled: false,
    retry: false,
    networkMode: "always",
  });

  function checkConnection() {
    void refetch();
  }

  function getErrorMessage() {
    if (axios.isAxiosError<ApiError>(error)) {
      return (
        error.response?.data?.message ??
        "Không thể kết nối backend. Kiểm tra Docker và CORS."
      );
    }

    return error?.message ?? "";
  }

  const result = loading ? "" : error ? getErrorMessage() : data;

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
