"use client";

import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { LoginRequest } from "@/lib/types/account";
import { accountApi } from "@/lib/api/account";
import { ApiError } from "@/lib/api/client";
import { useForm } from "react-hook-form";
import { LoginFormValues, loginSchema } from "@/lib/schema/formfield";
import { zodResolver } from "@hookform/resolvers/zod";
import InputForm from "@/components/InputForm";
import { setToken } from "@/lib/token";

export default function LoginForm() {
  const router = useRouter();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      id: "",
      password: "",
    },
  });

  const loginMutation = useMutation({
    mutationFn: (data: LoginRequest) => accountApi.login(data),
    onSuccess: (response) => {
      setToken(response.token);
      router.push("/members");
    },
    onError: (error: ApiError) => {
      form.setError("root", {
        message:
          error.status === 400
            ? "입력 정보를 확인해주세요."
            : "로그인에 실패했습니다. 다시 시도해주세요.",
      });
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    loginMutation.mutate(data);
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      {form.formState.errors.root && (
        <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
          {form.formState.errors.root.message}
        </div>
      )}

      <InputForm
        form={form}
        name="id"
        label="아이디"
        disabled={loginMutation.isPending}
      />

      <InputForm
        form={form}
        name="password"
        label="비밀번호"
        disabled={loginMutation.isPending}
        type="password"
      />

      <Button
        type="submit"
        className="w-full mt-6"
        disabled={loginMutation.isPending}
      >
        {loginMutation.isPending ? "로그인 중..." : "로그인"}
      </Button>
    </form>
  );
}
