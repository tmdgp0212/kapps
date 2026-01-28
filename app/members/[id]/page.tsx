"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { accountApi } from "@/lib/api/account";
import MemberDetail from "./MemberDetail";
import MemberEdit from "./MemberEdit";
import ErrorScreen from "@/components/ErrorScreen";

export default function MemberDetailPage() {
  const params = useParams();

  const memberId = params.id as string;

  const [isEditing, setIsEditing] = useState(false);

  const {
    data: member,
    isLoading,
    error: fetchError,
  } = useQuery({
    queryKey: ["account", memberId],
    queryFn: () => accountApi.getAccount(memberId),
  });

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg text-muted-foreground">로딩 중...</div>
      </div>
    );
  }

  if (fetchError || !member) {
    return (
      <ErrorScreen message="회원 정보를 불러오는 중 오류가 발생했습니다." />
    );
  }

  return (
    <div className="bg-background">
      <div className="py-8">
        <header className="container mx-auto max-w-2xl flex h-16 items-center justify-between">
          <h1 className="text-xl font-semibold">회원 상세 정보</h1>
          <Button asChild variant="outline">
            <Link href="/members">목록으로</Link>
          </Button>
        </header>

        <Card className="mx-auto max-w-2xl px-4">
          <CardHeader>
            <CardTitle>{member.nickName}님의 정보</CardTitle>
            <CardDescription>
              회원 정보를 조회하고 수정할 수 있습니다.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!isEditing ? (
              <MemberDetail member={member} setIsEditing={setIsEditing} />
            ) : (
              <MemberEdit member={member} setIsEditing={setIsEditing} />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
