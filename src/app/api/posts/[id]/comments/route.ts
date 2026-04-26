import { NextResponse } from "next/server";
import { StatusCodes } from "http-status-codes";
import { getSession } from "@/lib/api-utils";
import { getCommentsByPost, createComment } from "@/services/comments";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const comments = await getCommentsByPost(id);
    return NextResponse.json(comments, { status: StatusCodes.OK });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: StatusCodes.INTERNAL_SERVER_ERROR });
  }
}

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: StatusCodes.UNAUTHORIZED });
  }

  try {
    const { id } = await params;
    const { content } = await req.json();
    const comment = await createComment(id, (session as any).id, content);
    return NextResponse.json(comment, { status: StatusCodes.CREATED });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: StatusCodes.INTERNAL_SERVER_ERROR });
  }
}
