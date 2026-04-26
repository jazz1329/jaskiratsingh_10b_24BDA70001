import { NextResponse } from "next/server";
import { StatusCodes } from "http-status-codes";
import { getSession } from "@/lib/api-utils";
import { getPostsByUser } from "@/services/posts";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: StatusCodes.UNAUTHORIZED });
  }

  try {
    const posts = await getPostsByUser((session as any).id);
    return NextResponse.json(posts, { status: StatusCodes.OK });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: StatusCodes.INTERNAL_SERVER_ERROR });
  }
}
