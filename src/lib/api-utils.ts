import { NextResponse } from "next/server";
import { signToken, verifyToken } from "./jwt";
import { cookies } from "next/headers";

export async function createAuthCookie(response: NextResponse, user: any) {
  const userId = (user._id || user.id).toString();
  const token = await signToken({ id: userId, email: user.email, name: user.name });
  
  response.cookies.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 2, // 2 hours
    path: "/",
  });

  return response;
}

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  const payload = await verifyToken(token);
  return payload;
}
