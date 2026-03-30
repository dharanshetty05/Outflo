// src/app/api/leads/[id]/route.js

import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Lead from "@/models/Lead";

export async function PATCH(req, { params }) {
  await connectDB();

  const body = await req.json();

  const updated = await Lead.findByIdAndUpdate(params.id, body, {
    new: true,
  });

  return NextResponse.json(updated);
}