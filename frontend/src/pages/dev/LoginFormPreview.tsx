import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LogIn } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  loginSchema,
  type LoginFormValues,
} from "@/features/auth/schemas/loginSchema";

export function LoginFormPreview() {
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit() {
    setSuccess(true);
  }

  return (
    <section className="mt-5 rounded-xl border bg-card p-5">
      <h2 className="mb-1 font-semibold">
        Kiểm tra form đăng nhập
      </h2>

      <p className="mb-5 text-sm text-muted-foreground">
        Dữ liệu thử nghiệm, chưa gửi đến máy chủ.
      </p>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        onChange={() => setSuccess(false)}
        className="max-w-md space-y-4"
      >
        <div className="space-y-2">
          <Label htmlFor="email">Email công ty</Label>

          <Input
            id="email"
            type="email"
            placeholder="minh@example.com"
            autoComplete="off"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />

          {errors.email && (
            <p id="email-error" className="text-sm text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Mật khẩu</Label>

          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Nhập mật khẩu"
              autoComplete="off"
              className="pr-10"
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
              {...register("password")}
            />

            <button
              type="button"
              className="absolute inset-y-0 right-0 flex w-10
                         items-center justify-center text-muted-foreground
                         hover:text-foreground"
              aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>

          {errors.password && (
            <p id="password-error" className="text-sm text-destructive">
              {errors.password.message}
            </p>
          )}
        </div>

        <Button type="submit" className="w-full">
          <LogIn className="size-4" />
          Kiểm tra đăng nhập
        </Button>

        {success && (
          <p role="status" className="text-sm text-emerald-700">
            Dữ liệu hợp lệ. Form hoạt động bình thường.
          </p>
        )}
      </form>
    </section>
  );
}
