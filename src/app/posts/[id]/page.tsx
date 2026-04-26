"use client";
import { useEffect, useState, use } from "react";
import axios from "axios";
import { Spinner } from "@/components/ui/spinner";
import { CommentsSection } from "@/components/CommentsSection";
import { Button, buttonVariants } from "@/components/ui/button";
import { ChevronLeft, User, Calendar } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function PostDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await axios.get(`/api/posts/${resolvedParams.id}`);
        setPost(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [resolvedParams.id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="text-center py-20 space-y-4">
        <h2 className="text-3xl font-bold">Post not found</h2>
        <p className="text-muted-foreground">The post you're looking for might have been removed.</p>
        <Link 
          href="/" 
          className={cn(buttonVariants({ variant: "outline" }), "mt-4 font-bold")}
        >
          Go back home
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto space-y-10 pb-20">
      <Link 
        href="/" 
        className={cn(
          buttonVariants({ variant: "ghost", size: "sm" }), 
          "mb-4 -ml-4 hover:bg-transparent hover:text-primary transition-colors flex items-center gap-1 font-semibold"
        )}
      >
        <ChevronLeft className="h-4 w-4" /> Back to feed
      </Link>

      <div className="space-y-6">
        <div className="space-y-4">
          <Badge className="px-3 py-1 text-xs uppercase tracking-widest font-bold">Community Blog</Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground border-y py-6 mt-8">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-medium uppercase tracking-tighter">Author</span>
                <span className="font-bold text-foreground text-base">{post.authorName}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                <Calendar className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-medium uppercase tracking-tighter">Published on</span>
                <span className="text-foreground text-base">{new Date(post.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="prose prose-zinc dark:prose-invert max-w-none pt-4">
          <p className="text-xl sm:text-2xl leading-relaxed text-muted-foreground/90 whitespace-pre-wrap font-light">
            {post.description}
          </p>
        </div>
      </div>

      <div className="pt-12 border-t">
        <CommentsSection postId={resolvedParams.id} />
      </div>
    </article>
  );
}
