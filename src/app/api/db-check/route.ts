import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
 try {
  const client = await clientPromise;
  await client.db("admin").command({ ping: 1 });

  return NextResponse.json({
   success: true,
   message: "Connection to MongoDB Atlas successfully established.",
  });
 } catch {
  return NextResponse.json(
   {
    success: false,
    message: "Could not connect to MongoDB Atlas.",
   },
   { status: 500 },
  );
 }
}
