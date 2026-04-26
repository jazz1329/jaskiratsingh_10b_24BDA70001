import { NextResponse } from "next/server";
import { StatusCodes } from "http-status-codes";

export async function GET() {
  return NextResponse.json({ message: "API is working!" }, { status: StatusCodes.OK });
}
