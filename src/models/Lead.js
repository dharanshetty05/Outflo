// src/models/Lead.js

import mongoose from "mongoose";

const LeadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    instagramHandle: { type: String, required: true },

    status: {
      type: String,
      enum: [
        "new",
        "messaged",
        "followup1",
        "followup2",
        "replied",
        "closed",
        "cold",
      ],
      default: "new",
    },

    followUpCount: { type: Number, default: 0 },

    lastContactedAt: { type: Date },
    nextFollowUpAt: { type: Date },

    notes: { type: String },

  },
  { timestamps: true }
);

export default mongoose.models.Lead || mongoose.model("Lead", LeadSchema);