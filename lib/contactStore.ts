import type { ContactSubmission } from "@/types/content";

/**
 * Lightweight in-memory inquiry store for demo/development use.
 * Replace `saveContactSubmission` with your preferred database (Postgres, Supabase, MongoDB)
 * or transactional email provider (Resend, Nodemailer, SES) in production.
 */
const globalForStore = globalThis as unknown as {
  __prosiraContactStore?: ContactSubmission[];
};

const store = globalForStore.__prosiraContactStore ?? [];
if (!globalForStore.__prosiraContactStore) {
  globalForStore.__prosiraContactStore = store;
}

export function saveContactSubmission(
  input: Omit<ContactSubmission, "id" | "createdAt">
): ContactSubmission {
  const entry: ContactSubmission = {
    ...input,
    id: `PRS-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
  };
  store.unshift(entry);
  if (store.length > 200) store.pop();
  return entry;
}

export function getRecentSubmissionsCount(): number {
  return store.length;
}
