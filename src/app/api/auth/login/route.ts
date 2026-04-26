import { NextResponse } from "next/server";
import { StatusCodes } from "http-status-codes";
import argon2 from "argon2";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { createAuthCookie } from "@/lib/api-utils";
import { logError } from "@/lib/logger";

export async function POST(req: Request) {
  try {
    await connectDB();
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Missing fields" }, { status: StatusCodes.BAD_REQUEST });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: StatusCodes.UNAUTHORIZED });
    }

    const isValid = await argon2.verify(user.password, password);
    if (!isValid) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: StatusCodes.UNAUTHORIZED });
    }

    const response = NextResponse.json({ 
      user: { id: user._id, name: user.name, email: user.email },
      message: "Login successful" 
    }, { status: StatusCodes.OK });

    return await createAuthCookie(response, user);
  } catch (error: any) {
    logError(error);
    return NextResponse.json({ error: error.message }, { status: StatusCodes.INTERNAL_SERVER_ERROR });
  }
}
