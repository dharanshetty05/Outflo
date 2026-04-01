export function getNextAction(lead) {
  const now = new Date();

  switch (lead.status) {
    case "new":
      return {
        status: "messaged",
        followUpCount: 0,
        lastContactedAt: now,
        nextFollowUpAt: new Date(now.getTime() + 86400000), // +1 day
      };

    case "messaged":
      return {
        status: "followup1",
        followUpCount: 1,
        lastContactedAt: now,
        nextFollowUpAt: new Date(now.getTime() + 3 * 86400000), // +3 days
      };

    case "followup1":
      return {
        status: "followup2",
        followUpCount: 2,
        lastContactedAt: now,
        nextFollowUpAt: null,
      };

    default:
      return null; // no action
  }
}