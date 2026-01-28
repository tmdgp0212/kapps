"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { accountApi } from "@/lib/api/account";
import { ApiError } from "@/lib/api/client";
import { SignupRequest } from "@/lib/types/account";
import { useForm } from "react-hook-form";
import { SignupFormValues, signupSchema } from "@/lib/schema/formfield";
import { zodResolver } from "@hookform/resolvers/zod";
import InputForm from "@/components/InputForm";
import SelectForm from "@/components/SelectForm";
import NicknameInput from "@/components/NicknameInput";

const roleOptions = [
  {
    label: "일반 사용자",
    value: "USER",
  },
  {
    label: "게스트",
    value: "GUEST",
  },
  {
    label: "관리자",
    value: "ADMIN",
  },
];

export default function SignupForm() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [isNicknameValid, setIsNicknameValid] = useState(false);

  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      id: "",
      nickName: "",
      password: "",
      confirmPassword: "",
      role: "USER",
    },
  });

  const signupMutation = useMutation({
    mutationFn: (data: SignupRequest) => accountApi.signup(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["accountList"] });
      router.push("/login");
    },
    onError: (error: ApiError) => {
      form.setError("root", {
        message:
          error.status === 400
            ? "입력 정보를 확인해주세요."
            : "회원가입에 실패했습니다. 다시 시도해주세요.",
      });
    },
  });

  const onSubmit = (data: SignupFormValues) => {
    if (!isNicknameValid) {
      form.setError("nickName", { message: "닉네임 중복체크를 완료해주세요." });
      return;
    }

    const requestData: SignupRequest = {
      id: data.id,
      password: data.password,
      nickname: data.nickName,
      role: data.role,
    };
    signupMutation.mutate(requestData);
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
        disabled={signupMutation.isPending}
      />

      <NicknameInput form={form} onCheckChange={setIsNicknameValid} />

      <InputForm
        form={form}
        name="password"
        label="비밀번호"
        disabled={signupMutation.isPending}
        type="password"
      />

      <InputForm
        form={form}
        name="confirmPassword"
        label="비밀번호 확인"
        disabled={signupMutation.isPending}
        type="password"
      />

      <SelectForm
        form={form}
        label="역할"
        name="role"
        disabled={signupMutation.isPending}
        options={roleOptions}
      />

      <Button
        type="submit"
        className="w-full mt-6"
        disabled={signupMutation.isPending}
      >
        {signupMutation.isPending ? "가입 중..." : "회원가입"}
      </Button>
    </form>
  );
}
