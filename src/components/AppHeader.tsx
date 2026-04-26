"use client";
import Link from "next/link";
import { NavUser } from "./NavUser";
import { useAuthStore } from "@/store/useAuthStore";
import { Feather } from "lucide-react";

export function AppHeader() {
  const { user, _hasHydrated } = useAuthStore();

  return (
    <header className="w-full border-b bg-background">
      <div className="container mx-auto px-6 flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-primary p-1.5 rounded-lg shadow-sm">
              <Feather className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl tracking-tight text-foreground uppercase tracking-widest">
              Insight
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              href="/" 
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Discover
            </Link>
            {_hasHydrated && user && (
              <Link 
                href="/my-posts" 
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                My Posts
              </Link>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <NavUser />
        </div>
      </div>
    </header>
  );
}
