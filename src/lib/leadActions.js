// src/lib/leadActions.js

export function markAsMessaged(lead) {
  const now = new Date();

  return {
    status: "messaged",
    lastContactedAt: now,
    followUpCount: 0,
    nextFollowUpAt: new Date(now.getTime() + 24 * 60 * 60 * 1000), // +1 day
  };
}