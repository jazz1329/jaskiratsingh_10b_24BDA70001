import Comment from "@/models/Comment";
import User from "@/models/User";

import { connectDB } from "@/lib/db";
export async function getCommentsByPost(postId: string) {
  await connectDB();
  const comments = await Comment.find({ postId }).sort({ createdAt: 1 }).lean();
  
  const commentsWithAuthor = await Promise.all(comments.map(async (comment: any) => {
    const user = await User.findById(comment.userId).select('name').lean();
    return { ...comment, authorName: user ? (user as any).name : 'Unknown', id: comment._id.toString() };
  }));

  return commentsWithAuthor;
}

export async function createComment(postId: string, userId: string, content: string) {
  await connectDB();
  return await Comment.create({ postId, userId, content });
}
