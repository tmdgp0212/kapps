"use client";

import { Button } from "@/components/ui/button";
import { removeToken } from "@/lib/token";
import { LogOut } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

export default function MemberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    removeToken();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-background bg-linear-to-br">
      <nav className="border-b bg-card">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-semibold">
            {pathname === "/members" ? "회원 목록" : "회원 상세"}
          </h1>

          <Button variant="ghost" onClick={handleLogout}>
            로그아웃
            <LogOut />
          </Button>
        </div>
      </nav>
      {children}
    </div>
  );
}
