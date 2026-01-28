"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Account } from "@/lib/types/account";
import { cn } from "@/lib/utils";
import Link from "next/link";

const roleConfig = {
  ADMIN: {
    label: "관리자",
    className: "bg-destructive text-white",
  },
  USER: {
    label: "일반 사용자",
    className: "bg-primary text-primary-foreground",
  },
  GUEST: {
    label: "게스트",
    className: "bg-secondary text-secondary-foreground",
  },
};

export default function MemberListCard({ member }: { member: Account }) {
  const roleStyle = roleConfig[member.role] || roleConfig.GUEST;

  return (
    <Card key={member.id} className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{member.nickName}</span>
          <Badge className={cn("px-3 py-1", roleStyle.className)}>
            {member.role}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">ID: {member.id}</p>
        <Button asChild variant="outline" className="w-full">
          <Link href={`/members/${member.seq}`}>상세보기</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
