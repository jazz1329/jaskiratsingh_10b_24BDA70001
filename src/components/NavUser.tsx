"use client";
import { useAuthStore } from "@/store/useAuthStore";
import { Button, buttonVariants } from "./ui/button";
import { LogOut, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export function NavUser() {
  const { user, logout, _hasHydrated } = useAuthStore();
  const router = useRouter();

  if (!_hasHydrated) return null;

  if (!user) {
    return (
      <div className="flex items-center gap-4">
        <Link 
          href="/login" 
          className="text-sm font-medium hover:underline underline-offset-4"
        >
          Sign In
        </Link>
        <Link 
          href="/register" 
          className={cn(
            buttonVariants({ size: "sm" }), 
            "px-4 font-bold"
          )}
        >
          Get Started
        </Link>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        <User className="h-4 w-4 text-muted-foreground" />
        <span className="hidden sm:inline-block text-sm font-semibold">{user.name}</span>
      </div>
      <Button 
        variant="outline" 
        size="sm" 
        onClick={handleLogout} 
        className="font-bold h-8 px-3"
      >
        <LogOut className="h-3.5 w-3.5 mr-1.5" />
        Logout
      </Button>
    </div>
  );
}
