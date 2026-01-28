import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { accountApi } from "@/lib/api/account";
import { ApiError } from "@/lib/api/client";
import { removeToken } from "@/lib/token";
import { Account } from "@/lib/types/account";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface Props {
  member: Account;
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function MemberDetail({ member, setIsEditing }: Props) {
  const queryClient = useQueryClient();
  const router = useRouter();

  const [error, setError] = useState("");

  const deleteMutation = useMutation({
    mutationFn: () => accountApi.deleteAccount(member.seq),
    onSuccess: () => {
      removeToken();
      queryClient.invalidateQueries({ queryKey: ["accountList"] });
      router.push("/");
    },
    onError: (error: ApiError) => {
      if (error.status === 401) {
        setError("인증이 필요합니다. 다시 로그인해주세요.");
        removeToken();
        router.push("/login");
      } else {
        setError("탈퇴에 실패했습니다. 다시 시도해주세요.");
      }
    },
  });

  const handleEdit = () => {
    setIsEditing(true);
    setError("");
  };

  const handleDelete = () => {
    if (confirm("정말 탈퇴하시겠습니까? 이 작업은 되돌릴 수 없습니다.")) {
      deleteMutation.mutate();
    }
  };

  return (
    <>
      {error && (
        <div className="mb-4 rounded-md bg-destructive/15 p-3 text-sm text-destructive">
          {error}
        </div>
      )}
      <div className="space-y-4">
        <div>
          <Label>회원 ID</Label>
          <p className="text-sm font-medium">{member.id}</p>
        </div>
        <div>
          <Label>닉네임</Label>
          <p className="text-sm font-medium">{member.nickName}</p>
        </div>
        <div>
          <Label>권한</Label>
          <p className="text-sm font-medium">{member.role}</p>
        </div>
        <div className="flex gap-2 pt-4">
          <Button onClick={handleEdit} className="flex-1">
            수정
          </Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
            className="flex-1"
          >
            {deleteMutation.isPending ? "처리 중..." : "탈퇴"}
          </Button>
        </div>
      </div>
    </>
  );
}
