"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuthStore } from "@/store/useAuthStore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Trash2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function MyPostsPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, _hasHydrated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (_hasHydrated && !user) {
      router.push("/login");
    }
  }, [_hasHydrated, user, router]);

  const fetchMyPosts = async () => {
    try {
      const response = await axios.get("/api/posts/mine");
      setPosts(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchMyPosts();
    }
  }, [user]);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post?")) return;
    try {
      await axios.delete(`/api/posts/${id}`);
      toast.success("Post deleted");
      fetchMyPosts();
    } catch (error) {
      toast.error("Failed to delete post");
    }
  };

  if (!_hasHydrated || loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Posts</h1>
        <p className="text-muted-foreground mt-1 text-lg">Manage the content you've shared with the community.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map((post) => (
          <Card key={post.id} className="group overflow-hidden">
            <CardHeader>
              <CardTitle className="group-hover:text-primary transition-colors">{post.title}</CardTitle>
              <CardDescription>
                Created on {new Date(post.createdAt).toLocaleDateString()}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="line-clamp-2 text-sm text-muted-foreground leading-relaxed">
                {post.description}
              </p>
            </CardContent>
            <CardFooter className="flex justify-between gap-4 pt-4 border-t bg-muted/5">
              <Link 
                href={`/posts/${post.id}`}
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-2 flex-1 font-bold")}
              >
                <ExternalLink className="h-4 w-4" /> View
              </Link>
              <Button 
                variant="destructive" 
                size="sm" 
                className="gap-2 flex-1 font-bold"
                onClick={() => handleDelete(post.id)}
              >
                <Trash2 className="h-4 w-4" /> Delete
              </Button>
            </CardFooter>
          </Card>
        ))}
        {posts.length === 0 && (
          <div className="col-span-full text-center py-32 bg-muted/20 rounded-xl border-2 border-dashed flex flex-col items-center gap-4">
            <div className="bg-muted p-4 rounded-full">
              <ExternalLink className="h-8 w-8 text-muted-foreground" />
            </div>
            <div className="max-w-xs space-y-1">
              <p className="font-bold text-lg">No posts yet</p>
              <p className="text-sm text-muted-foreground">You haven't created any posts. Start sharing your thoughts today!</p>
            </div>
            <Link 
              href="/" 
              className={cn(buttonVariants({ variant: "link" }), "mt-2 text-primary font-bold")}
            >
              Create your first post
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
