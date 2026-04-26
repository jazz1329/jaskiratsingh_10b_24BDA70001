import { NextResponse } from "next/server";
import { StatusCodes } from "http-status-codes";
import { getSession } from "@/lib/api-utils";
import { getPostById, deletePost } from "@/services/posts";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const post = await getPostById(id);
    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: StatusCodes.NOT_FOUND });
    }
    return NextResponse.json(post, { status: StatusCodes.OK });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: StatusCodes.INTERNAL_SERVER_ERROR });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: StatusCodes.UNAUTHORIZED });
  }

  try {
    const { id } = await params;
    await deletePost(id, (session as any).id);
    return NextResponse.json({ message: "Post deleted" }, { status: StatusCodes.OK });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: StatusCodes.INTERNAL_SERVER_ERROR });
  }
}
