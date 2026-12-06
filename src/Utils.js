export const formatDate = (d) =>
  d
    ? new Date(d).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";

export const STATUS_LABELS = {
  applied: "Applied",
  "under-review": "Under Review",
  shortlisted: "Shortlisted",
  rejected: "Rejected",
};