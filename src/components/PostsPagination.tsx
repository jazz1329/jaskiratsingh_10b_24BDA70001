"use client";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";

export function PostsPagination({ page, setPage }: { page: number, setPage: (p: number) => void }) {
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchTotal = async () => {
      try {
        const response = await axios.get(`/api/posts?page=1&limit=6`);
        setTotalPages(response.data.totalPages);
      } catch (error) {
        console.error(error);
      }
    };
    fetchTotal();
  }, []);

  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-col items-center gap-6 mt-20">
      <div className="flex items-center gap-3 bg-secondary/30 p-2 rounded-2xl border border-border/50">
        <Button 
          variant="ghost" 
          size="icon" 
          disabled={page === 1} 
          onClick={() => {
              setPage(page - 1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="rounded-xl h-12 w-12 hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        
        <div className="px-6 flex flex-col items-center">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Index</span>
          <span className="text-sm font-black tracking-tighter">
            {page} <span className="text-muted-foreground font-medium mx-1">/</span> {totalPages}
          </span>
        </div>

        <Button 
          variant="ghost" 
          size="icon" 
          disabled={page === totalPages} 
          onClick={() => {
              setPage(page + 1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="rounded-xl h-12 w-12 hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
      
      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest animate-pulse">
        {page < totalPages ? "Deeper exploration awaits" : "End of the stream"}
      </p>
    </div>
  );
}
