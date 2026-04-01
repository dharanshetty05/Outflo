import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Lead from "@/models/Lead";

export async function PATCH(req, context) {
  await connectDB();

  const { id } = await context.params; // ✅ FIX HERE

  const body = await req.json();

  const updated = await Lead.findByIdAndUpdate(
    id,
    body,
    { returnDocument: "after" } // ✅ updated mongoose fix
  );

  return NextResponse.json(updated);
}