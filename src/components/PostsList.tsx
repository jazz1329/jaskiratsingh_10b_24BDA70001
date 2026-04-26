"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button, buttonVariants } from "./ui/button";
import { Loader2, ArrowRight, User } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function PostsList({ page }: { page: number }) {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`/api/posts?page=${page}&limit=6`);
        setPosts(response.data.posts);
      } catch (error) {
        console.error("Failed to fetch posts", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, [page]);

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center py-40">
        <Loader2 className="h-8 w-8 text-primary animate-spin" />
        <p className="mt-4 text-sm font-medium text-muted-foreground">Loading posts...</p>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-20 border-2 border-dashed rounded-lg">
        <h3 className="text-lg font-semibold">No posts available</h3>
        <p className="text-muted-foreground mt-1">Check back later or create one yourself.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {posts.map((post) => (
        <Card key={post.id} className="flex flex-col border shadow-sm hover:shadow-md transition-shadow duration-200">
          <CardHeader className="space-y-3">
            <div className="flex justify-between items-center">
              <Badge variant="outline" className="font-semibold text-[10px] uppercase">Post</Badge>
              <span className="text-[10px] text-muted-foreground font-medium">
                {new Date(post.createdAt).toLocaleDateString()}
              </span>
            </div>
            
            <CardTitle className="line-clamp-2 text-xl font-bold leading-tight">
              {post.title}
            </CardTitle>
            
            <div className="flex items-center gap-2 text-muted-foreground">
              <User className="h-3 w-3" />
              <span className="text-xs font-semibold">{post.authorName}</span>
            </div>
          </CardHeader>
          
          <CardContent className="flex-grow pt-0">
            <p className="line-clamp-3 text-sm text-muted-foreground leading-relaxed">
              {post.description}
            </p>
          </CardContent>
          
          <CardFooter className="pt-0">
            <Link 
              href={`/posts/${post.id}`}
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }), 
                "w-full justify-between font-bold text-xs"
              )}
            >
              Read More
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
