"use client";

import { useState } from "react";
import { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { accountApi } from "@/lib/api/account";
import { ApiError } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import InputForm from "@/components/InputForm";

interface Props<T extends FieldValues> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: UseFormReturn<T>;
  name?: Path<T>;
  label?: string;
  initialNickname?: string; // 수정 페이지용
  onCheckChange: (isValid: boolean) => void;
}

export default function NicknameInput<T extends FieldValues>({
  form,
  name = "nickName" as Path<T>,
  label = "닉네임",
  initialNickname = "",
  onCheckChange,
}: Props<T>) {
  const [isChecked, setIsChecked] = useState(false);

  const checkNicknameMutation = useMutation({
    mutationFn: (nickname: string) => accountApi.checkNickname(nickname),
    onSuccess: () => {
      form.clearErrors(name);
      setIsChecked(true);
      onCheckChange(true);
    },
    onError: (error: ApiError) => {
      setIsChecked(false);
      onCheckChange(false);
      form.setError(name, {
        message:
          error.status === 400
            ? "이미 사용 중인 닉네임입니다."
            : "확인 중 오류가 발생했습니다.",
      });
    },
  });

  const handleNicknameCheck = async () => {
    const currentNickname = form.getValues(name);

    const isValid = await form.trigger(name);
    if (!isValid) return;

    checkNicknameMutation.mutate(currentNickname);
  };

  const handleChange = (value: string) => {
    // 수정 모드일 때 원래 닉네임으로 돌아오면 확인된 것으로 간주
    if (initialNickname && value === initialNickname) {
      setIsChecked(false);
      form.clearErrors(name);
      onCheckChange(true);
      return;
    }

    setIsChecked(false);
    onCheckChange(false);
    form.clearErrors(name);
  };

  const isButtonDisabled =
    checkNicknameMutation.isPending ||
    isChecked ||
    (initialNickname !== "" && initialNickname === form.getValues(name));

  return (
    <div className="relative">
      <InputForm
        form={form}
        name={name}
        label={label}
        onCustomChange={handleChange}
        rightSection={
          <Button
            type="button"
            variant="outline"
            onClick={handleNicknameCheck}
            disabled={isButtonDisabled}
            className="text-black"
          >
            {checkNicknameMutation.isPending ? "확인 중..." : "중복체크"}
          </Button>
        }
      />
      {isChecked && !form.formState.errors[name] && (
        <p className="absolute right-0 top-0 text-sm text-green-600">
          사용 가능한 닉네임입니다.
        </p>
      )}
    </div>
  );
}
