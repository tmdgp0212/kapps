"use client";

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";

export default function ErrorScreen({ message }: { message: string }) {
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-destructive">오류 발생</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{message}</p>
          <Button onClick={() => router.push("/")} className="mt-4 w-full">
            홈으로 돌아가기
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
