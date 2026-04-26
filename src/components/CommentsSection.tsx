"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuthStore } from "@/store/useAuthStore";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Spinner } from "./ui/spinner";
import { Card, CardContent } from "./ui/card";
import { User, Send } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

export function CommentsSection({ postId }: { postId: string }) {
  const [comments, setComments] = useState<any[]>([]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user, _hasHydrated } = useAuthStore();

  const fetchComments = async () => {
    try {
      const response = await axios.get(`/api/posts/${postId}/comments`);
      setComments(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    
    setIsSubmitting(true);
    try {
      await axios.post(`/api/posts/${postId}/comments`, { content });
      setContent("");
      toast.success("Comment added!");
      fetchComments();
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Failed to add comment");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 mt-12 pb-20">
      <div className="flex items-center gap-2 border-b pb-2">
        <h3 className="text-xl font-bold">Comments</h3>
        <span className="bg-muted px-2 py-0.5 rounded-full text-xs font-bold">{comments.length}</span>
      </div>

      {_hasHydrated && user ? (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input 
            value={content} 
            onChange={(e) => setContent(e.target.value)} 
            placeholder="Write a comment..." 
            className="flex-grow"
            disabled={isSubmitting}
          />
          <Button type="submit" disabled={isSubmitting || !content.trim()} className="gap-2">
            {isSubmitting ? <Spinner className="h-4 w-4" /> : <Send className="h-4 w-4" />}
            Post
          </Button>
        </form>
      ) : (
        <p className="text-sm text-muted-foreground bg-muted/30 p-4 rounded-lg text-center">
          Please <Link href="/login" className="text-primary font-bold">login</Link> to leave a comment.
        </p>
      )}

      {loading ? (
        <div className="flex justify-center py-4">
          <Spinner className="h-6 w-6" />
        </div>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <Card key={comment.id} className="border-none shadow-none bg-muted/20">
              <CardContent className="p-4 flex gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <User className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-sm">{comment.authorName}</span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(comment.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm">{comment.content}</p>
                </div>
              </CardContent>
            </Card>
          ))}
          {comments.length === 0 && !loading && (
            <p className="text-center text-sm text-muted-foreground py-4">No comments yet. Be the first!</p>
          )}
        </div>
      )}
    </div>
  );
}
