"use client";

import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { accountApi } from "@/lib/api/account";
import type { Account } from "@/lib/types/account";
import ErrorScreen from "@/components/ErrorScreen";
import MemberListCard from "./MemberListCard";

export default function MembersPage() {
  const {
    data: members,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["accountList"],
    queryFn: () => accountApi.getAccountList(),
  });

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg text-muted-foreground">로딩 중...</div>
      </div>
    );
  }

  if (error)
    return (
      <ErrorScreen message="회원 목록을 불러오는 중 오류가 발생했습니다." />
    );

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <p className="text-muted-foreground">
          총 {members?.list.length || 0}명의 회원이 있습니다.
        </p>
      </div>

      {members?.list.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">등록된 회원이 없습니다.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {members?.list.map((member: Account) => (
            <MemberListCard key={member.id} member={member} />
          ))}
        </div>
      )}
    </main>
  );
}
