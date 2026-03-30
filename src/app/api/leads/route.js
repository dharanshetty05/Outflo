// src/app/api/leads/route.js

import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Lead from "@/models/Lead";

export async function POST(req) {
  await connectDB();

  const body = await req.json();

  const lead = await Lead.create(body);

  return NextResponse.json(lead);
}

export async function GET() {
  await connectDB();

  const leads = await Lead.find().sort({ createdAt: -1 });

  return NextResponse.json(leads);
}