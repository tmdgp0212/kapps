import InputForm from "@/components/InputForm";
import NicknameInput from "@/components/NicknameInput";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { accountApi } from "@/lib/api/account";
import { ApiError } from "@/lib/api/client";
import { editMemberSchema, EditMemberValues } from "@/lib/schema/formfield";
import { removeToken } from "@/lib/token";
import { Account, MemberEditRequest } from "@/lib/types/account";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

interface Props {
  member: Account;
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function MemberEdit({ member, setIsEditing }: Props) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [isNicknameValid, setIsNicknameValid] = useState(true);

  const form = useForm<EditMemberValues>({
    resolver: zodResolver(editMemberSchema),
    defaultValues: {
      nickName: "",
      password: "",
      confirmPassword: "",
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: MemberEditRequest) =>
      accountApi.updateAccount(member.seq, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["account", `${member.seq}`] });
      queryClient.invalidateQueries({ queryKey: ["accountList"] });
      setIsEditing(false);
      form.clearErrors();
    },
    onError: (error: ApiError) => {
      if (error.status === 401) {
        form.setError("root", {
          message: "인증이 필요합니다. 다시 로그인해주세요.",
        });
        removeToken();
        router.push("/login");
      } else if (error.status === 400) {
        form.setError("root", {
          message: "입력 정보를 확인해주세요.",
        });
      } else {
        form.setError("root", {
          message: "수정에 실패했습니다. 다시 시도해주세요.",
        });
      }
    },
  });

  const handleCancel = () => {
    setIsEditing(false);
    form.clearErrors();
    if (member) {
      form.reset({ nickName: member.nickName });
    }
  };

  const onSubmit = (data: EditMemberValues) => {
    if (!isNicknameValid) {
      form.setError("nickName", { message: "닉네임 중복체크를 완료해주세요." });
      return;
    }

    // 변경사항 없는 경우 return
    if (
      member.nickName === data.nickName &&
      (!data.password || member.password === data.password)
    ) {
      return form.setError("root", {
        message: "변경사항이 없습니다.",
      });
    }

    let requestData: MemberEditRequest = {};

    if (member.nickName !== data.nickName) {
      requestData = { ...requestData, nickname: data.nickName };
    }
    if (data.password && member.password !== data.password) {
      requestData = { ...requestData, password: data.password };
    }

    updateMutation.mutate(requestData);
  };

  useEffect(() => {
    if (member) {
      form.reset({ nickName: member.nickName });
    }
  }, [member]);

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      {form.formState.errors.root && (
        <div className="mb-6 rounded-md bg-destructive/15 p-3 text-sm text-destructive">
          {form.formState.errors.root.message}
        </div>
      )}
      <div className="space-y-2">
        <Label>회원 ID</Label>
        <p className="text-sm font-medium text-muted-foreground">{member.id}</p>
      </div>

      <NicknameInput
        form={form}
        initialNickname={member.nickName}
        onCheckChange={setIsNicknameValid}
      />

      <InputForm
        form={form}
        name="password"
        label="비밀번호"
        disabled={updateMutation.isPending}
        type="password"
        placeholder="변경을 원하는 경우 입력합니다"
      />

      <InputForm
        form={form}
        name="confirmPassword"
        label="비밀번호 확인"
        disabled={updateMutation.isPending}
        type="password"
        placeholder="변경을 원하는 경우 입력합니다"
      />

      <div className="space-y-2">
        <Label>권한</Label>
        <p className="text-sm font-medium text-muted-foreground">
          {member.role}
        </p>
      </div>
      <div className="flex gap-2 pt-4">
        <Button
          type="submit"
          disabled={updateMutation.isPending}
          className="flex-1"
        >
          {updateMutation.isPending ? "저장 중..." : "저장"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleCancel}
          disabled={updateMutation.isPending}
          className="flex-1"
        >
          취소
        </Button>
      </div>
    </form>
  );
}
