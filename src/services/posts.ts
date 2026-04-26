import Post from "@/models/Post";
import User from "@/models/User";
import { connectDB } from "@/lib/db";

export async function getAllPosts(page = 1, limit = 10) {
  await connectDB();
  const skip = (page - 1) * limit;
  const posts = await Post.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean();
  const total = await Post.countDocuments();

  const postsWithAuthor = await Promise.all(posts.map(async (post: any) => {
    const user = await User.findById(post.userId).select('name').lean();
    return { ...post, authorName: user ? (user as any).name : 'Unknown', id: post._id.toString() };
  }));

  return { posts: postsWithAuthor, total, page, totalPages: Math.ceil(total / limit) };
}

export async function getPostsByUser(userId: string) {
  await connectDB();
  const posts = await Post.find({ userId }).sort({ createdAt: -1 }).lean();
  return posts.map((post: any) => ({ ...post, id: post._id.toString() }));
}

export async function createPost(userId: string, title: string, description: string) {
  await connectDB();
  return await Post.create({ userId, title, description });
}

export async function getPostById(postId: string) {
  await connectDB();
  const post = await Post.findById(postId).lean();
  if (!post) return null;
  const user = await User.findById((post as any).userId).select('name').lean();
  return { ...post, authorName: user ? (user as any).name : 'Unknown', id: (post as any)._id.toString() };
}

export async function deletePost(postId: string, userId: string) {
  await connectDB();
  return await Post.findOneAndDelete({ _id: postId, userId });
}
