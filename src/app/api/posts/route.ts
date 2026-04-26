import { NextResponse } from "next/server";
import { StatusCodes } from "http-status-codes";
import { getSession } from "@/lib/api-utils";
import { getAllPosts, createPost } from "@/services/posts";
import { logError } from "@/lib/logger";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");

  try {
    const data = await getAllPosts(page, limit);
    return NextResponse.json(data, { status: StatusCodes.OK });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: StatusCodes.INTERNAL_SERVER_ERROR });
  }
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: StatusCodes.UNAUTHORIZED });
  }

  try {
    const { title, description } = await req.json();
    const post = await createPost((session as any).id.toString(), title, description);
    return NextResponse.json(post, { status: StatusCodes.CREATED });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: StatusCodes.INTERNAL_SERVER_ERROR });
  }
}
