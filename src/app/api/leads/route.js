import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Lead from "@/models/Lead";

// CREATE LEAD
export async function POST(req) {
  await connectDB();

  const body = await req.json();

  const lead = await Lead.create({
    name: body.name,
    instagramHandle: body.instagramHandle,
    notes: body.notes || "",
  });

  return NextResponse.json(lead);
}

// GET ALL LEADS
export async function GET() {
  await connectDB();

  const leads = await Lead.find().sort({ createdAt: -1 });

  return NextResponse.json(leads);
}