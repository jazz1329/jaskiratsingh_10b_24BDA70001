"use client";
import { useState } from "react";
import { PostsList } from "@/components/PostsList";
import { PostsPagination } from "@/components/PostsPagination";
import { useAuthStore } from "@/store/useAuthStore";
import { Button, buttonVariants } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import axios from "axios";
import { toast } from "sonner";

export default function Home() {
  const [page, setPage] = useState(1);
  const { user, _hasHydrated } = useAuthStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreatePost = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;

    if (!title || !description) return;

    setIsSubmitting(true);
    try {
      await axios.post("/api/posts", { title, description });
      toast.success("Post created successfully!");
      setIsDialogOpen(false);
      setPage(1); 
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Failed to create post");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-12 pb-20 mt-10">
      {!user && (
        <section className="bg-primary p-12 rounded-lg text-primary-foreground text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h1 className="text-4xl font-extrabold sm:text-6xl tracking-tight">
              Share your insights with the world.
            </h1>
            <p className="text-xl text-primary-foreground/80 font-medium">
              Join the community of writers and thinkers on Insight.
            </p>
            <div className="flex justify-center gap-4">
              <Link 
                href="/register" 
                className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "font-bold")}
              >
                Sign Up Now
              </Link>
            </div>
          </div>
        </section>
      )}

      <div className="flex flex-col sm:flex-row justify-between items-end gap-6 pt-4">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Recent Posts</h2>
          <p className="text-muted-foreground font-medium">Browse the latest community updates.</p>
        </div>
        
        {_hasHydrated && user && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger 
              render={
                <Button variant="default" size="default" className="rounded-md">
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Create Post
                </Button>
              }
            />
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>New Post</DialogTitle>
                <DialogDescription>
                  Enter the title and content for your new post.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreatePost} className="space-y-4 py-4">
                <div className="space-y-1.5">
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" name="title" placeholder="Title" required />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="description">Content</Label>
                  <Textarea 
                    id="description" 
                    name="description" 
                    placeholder="Write your story..." 
                    className="min-h-[150px]"
                    required 
                  />
                </div>
                <DialogFooter className="gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Creating..." : "Save Post"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <div className="grid gap-8">
        <PostsList page={page} />
        <PostsPagination page={page} setPage={setPage} />
      </div>
    </div>
  );
}
